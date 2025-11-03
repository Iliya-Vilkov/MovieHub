import base64
import io
import uuid

from django.core.exceptions import ValidationError
from django.core.files.base import ContentFile
from PIL import Image


def validate_username(value):
    """Проверяет соответствие вводимого ника требованиям
    """
    import re
    regex = r"^[\w.@+-]{1,150}$"
    if not re.match(regex, value):
        raise ValidationError("Никнейм не соответствует требованиям.")


def validate_base64_image(base64_string, max_size_mb=5):
    """
    Валидирует Base64 изображение

    Args:
        base64_string (str): Base64 строка изображения
        max_size_mb (int): Максимальный размер в мегабайтах

    Returns:
        tuple: (is_valid, error_message, image_data)
    """
    try:
        # Проверяем формат
        if not base64_string.startswith("data:image/"):
            return False, (
                "Изображение должно быть в формате data:image/...;base64,...",
                None
            )

        # Извлекаем заголовок и данные
        header, data = base64_string.split(",", 1)

        # Проверяем поддерживаемые форматы
        supported_formats = [
            "data:image/png;base64,", "data:image/jpeg;base64,",
            "data:image/jpg;base64,", "data:image/webp;base64,"
        ]
        if not any(base64_string.startswith(fmt) for fmt in supported_formats):
            return False, (
                "Поддерживаются только форматы PNG, JPEG, JPG и WebP",
                None
            )

        # Декодируем данные
        try:
            image_data = base64.b64decode(data)
        except Exception:
            return False, "Некорректные Base64 данные", None

        # Проверяем размер
        size_mb = len(image_data) / (1024 * 1024)
        if size_mb > max_size_mb:
            return False, (
                f"Размер изображения не должен превышать {max_size_mb}MB",
                None
            )

        # Проверяем, что это действительно изображение
        try:
            image = Image.open(io.BytesIO(image_data))
            image.verify()  # Проверяем целостность изображения
        except Exception:
            return False, "Файл не является корректным изображением", None

        return True, None, image_data

    except Exception as e:
        return False, f"Ошибка валидации: {str(e)}", None


def resize_base64_image(
        base64_string, max_width=300, max_height=300, quality=85
):
    """
    Изменяет размер Base64 изображения

    Args:
        base64_string (str): Base64 строка изображения
        max_width (int): Максимальная ширина
        max_height (int): Максимальная высота
        quality (int): Качество сжатия (для JPEG)

    Returns:
        str: Base64 строка измененного изображения
    """
    try:
        # Извлекаем данные
        header, data = base64_string.split(",", 1)
        image_data = base64.b64decode(data)

        # Открываем изображение
        image = Image.open(io.BytesIO(image_data))

        # Конвертируем в RGB если необходимо
        if image.mode in ("RGBA", "LA", "P"):
            # Создаем белый фон для прозрачных изображений
            background = Image.new("RGB", image.size, (255, 255, 255))
            if image.mode == "P":
                image = image.convert("RGBA")
            mask = image.split()[-1] if image.mode == "RGBA" else None
            background.paste(image, mask=mask)
            image = background

        # Изменяем размер с сохранением пропорций
        try:
            # Для новых версий Pillow
            image.thumbnail((max_width, max_height), Image.Resampling.LANCZOS)
        except AttributeError:
            # Для старых версий Pillow
            image.thumbnail((max_width, max_height), Image.LANCZOS)

        # Сохраняем в байты
        output = io.BytesIO()

        # Определяем формат по заголовку
        if "png" in header.lower():
            image.save(output, format="PNG")
            new_header = "data:image/png;base64,"
        else:
            image.save(output, format="JPEG", quality=quality)
            new_header = "data:image/jpeg;base64,"

        # Кодируем в Base64
        encoded_string = base64.b64encode(output.getvalue()).decode("utf-8")

        return f"{new_header}{encoded_string}"

    except Exception:
        # В случае ошибки возвращаем исходное изображение
        return base64_string


def generate_avatar_filename():
    """
    Генерирует уникальное имя файла для аватара

    Returns:
        str: Уникальное имя файла
    """
    return f"avatar_{uuid.uuid4().hex[:8]}.jpg"


def base64_to_file(base64_string, filename=None):
    """
    Конвертирует Base64 строку в Django файл

    Args:
        base64_string (str): Base64 строка
        filename (str): Имя файла (опционально)

    Returns:
        ContentFile: Django файл
    """
    try:
        header, data = base64_string.split(",", 1)
        image_data = base64.b64decode(data)

        if not filename:
            # Определяем расширение по заголовку
            if "png" in header.lower():
                filename = generate_avatar_filename().replace(".jpg", ".png")
            else:
                filename = generate_avatar_filename()

        return ContentFile(image_data, name=filename)

    except Exception:
        return None


def is_base64_image(value):
    """
    Проверяет, является ли строка Base64 изображением

    Args:
        value (str): Проверяемая строка

    Returns:
        bool: True если это Base64 изображение
    """
    if not isinstance(value, str):
        return False

    return (
        value.startswith("data:image/")
        and ";base64," in value
        and len(value.split(",", 1)) == 2
    )
