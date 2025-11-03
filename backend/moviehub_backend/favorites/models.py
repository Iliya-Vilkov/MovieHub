from django.db import models

from movies.models import Movie
from users.models import User


class Favorite(models.Model):
    """Модель избранных фильмов"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="favorites",
        verbose_name="Пользователь"
    )
    movie = models.ForeignKey(
        Movie,
        on_delete=models.CASCADE,
        related_name="favorites",
        verbose_name="Фильм"
    )

    class Meta:
        verbose_name = "Избранный фильм"
        verbose_name_plural = "Избранные фильмы"
        ordering = ["-id"]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "movie"],
                name="unique_favorite"
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.movie.name}"
