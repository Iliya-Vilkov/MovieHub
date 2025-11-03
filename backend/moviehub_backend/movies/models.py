from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models

from movies.constants import (
    MAX_RATING,
    MIN_RATING,
    MOVIE_NAME_MAX_LENGTH,
    MIN_YEAR,
    MAX_YEAR,
)
from users.models import User


class Movie(models.Model):
    """Модель фильма"""
    TYPE_CHOICES = [
        ('movie', 'Фильм'),
        ('series', 'Сериал'),
    ]

    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="movies",
        verbose_name="Автор"
    )
    name = models.CharField(
        verbose_name="Название фильма",
        max_length=MOVIE_NAME_MAX_LENGTH,
        help_text="Название фильма"
    )
    image = models.ImageField(
        verbose_name="Постер фильма",
        upload_to="movies/",
        help_text="Постер фильма"
    )
    description = models.TextField(
        verbose_name="Описание фильма",
        help_text="Описание фильма"
    )
    actors = models.ManyToManyField(
        "actors.Actor",
        through="MovieActor",
        related_name="movies",
        verbose_name="Актёры"
    )
    genres = models.ManyToManyField(
        "genres.Genre",
        related_name="movies",
        verbose_name="Жанры"
    )
    year = models.PositiveSmallIntegerField(
        verbose_name="Год выпуска",
        validators=[
            MinValueValidator(MIN_YEAR),
            MaxValueValidator(MAX_YEAR)
        ],
        help_text="Год выпуска фильма"
    )
    director = models.CharField(
        verbose_name="Режиссёр",
        max_length=128,
        blank=True,
        help_text="Режиссёр фильма"
    )
    rating = models.DecimalField(
        verbose_name="Рейтинг",
        max_digits=3,
        decimal_places=1,
        validators=[
            MinValueValidator(MIN_RATING),
            MaxValueValidator(MAX_RATING)
        ],
        null=True,
        blank=True,
        help_text="Рейтинг фильма (от 0 до 10)"
    )
    duration = models.PositiveSmallIntegerField(
        verbose_name="Длительность (минуты)",
        null=True,
        blank=True,
        help_text="Длительность фильма в минутах"
    )
    movie_type = models.CharField(
        verbose_name="Тип",
        max_length=10,
        choices=TYPE_CHOICES,
        default='movie',
        help_text="Тип: фильм или сериал"
    )
    pub_date = models.DateTimeField(
        verbose_name="Дата публикации",
        auto_now_add=True
    )

    class Meta:
        verbose_name = "Фильм"
        verbose_name_plural = "Фильмы"
        ordering = ["-pub_date"]

    def __str__(self):
        return self.name


class MovieActor(models.Model):
    """Промежуточная модель для связи фильма и актёра с ролью"""
    movie = models.ForeignKey(
        Movie,
        on_delete=models.CASCADE,
        related_name="movie_actors",
        verbose_name="Фильм"
    )
    actor = models.ForeignKey(
        "actors.Actor",
        on_delete=models.CASCADE,
        related_name="movie_actors",
        verbose_name="Актёр"
    )
    role = models.CharField(
        verbose_name="Роль",
        max_length=128,
        blank=True,
        help_text="Роль актёра в фильме"
    )

    class Meta:
        verbose_name = "Актёр в фильме"
        verbose_name_plural = "Актёры в фильмах"
        ordering = ["-id"]
        constraints = [
            models.UniqueConstraint(
                fields=["movie", "actor"],
                name="unique_movie_actor"
            )
        ]

    def __str__(self):
        return f"{self.movie.name} - {self.actor.name}"
