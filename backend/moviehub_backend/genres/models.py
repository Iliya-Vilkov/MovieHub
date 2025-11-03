from django.db import models


class Genre(models.Model):
    """Модель жанра для фильмов"""
    name = models.CharField(
        verbose_name="Название жанра",
        max_length=32,
        unique=True,
        help_text="Уникальное название жанра"
    )
    slug = models.SlugField(
        verbose_name="Слаг жанра",
        max_length=32,
        unique=True,
        help_text="Уникальный слаг жанра"
    )
    color = models.CharField(
        verbose_name="Цвет жанра",
        max_length=7,
        help_text="Цвет в HEX формате (#FF5722)",
        default="#FF5722"
    )

    class Meta:
        verbose_name = "Жанр"
        verbose_name_plural = "Жанры"
        ordering = ["name"]

    def __str__(self):
        return self.name
