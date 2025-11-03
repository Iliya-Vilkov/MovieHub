from django.contrib.auth.models import AbstractUser
from django.db import models

from users.constants import EMAIL_FIELD_MAX_LENGTH, NAME_FIELD_MAX_LENGTH
from users.utils import validate_username


class User(AbstractUser):
    """Кастомная модель пользователя для проекта MovieHub
    """
    email = models.EmailField(
        verbose_name="Электронная почта",
        unique=True,
        max_length=EMAIL_FIELD_MAX_LENGTH,
    )
    username = models.CharField(
        verbose_name="Никнейм",
        unique=True,
        max_length=NAME_FIELD_MAX_LENGTH,
        validators=[validate_username],
    )
    first_name = models.CharField(
        verbose_name="Имя пользователя",
        max_length=NAME_FIELD_MAX_LENGTH,
        blank=True,
    )
    last_name = models.CharField(
        verbose_name="Фамилия пользователя",
        max_length=NAME_FIELD_MAX_LENGTH,
        blank=True,
    )
    avatar = models.TextField(
        verbose_name="Аватар",
        null=True,
        blank=True,
        help_text="Аватар пользователя в формате Base64"
    )

    class Meta:
        verbose_name = "Пользователь"
        verbose_name_plural = "Пользователи"
        ordering = ["username"]

    def __str__(self):
        return self.username
