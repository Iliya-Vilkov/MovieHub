from django.db import models

from movies.models import Movie
from users.models import User


class Watchlist(models.Model):
    """Модель списка для просмотра"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="watchlist",
        verbose_name="Пользователь"
    )
    movie = models.ForeignKey(
        Movie,
        on_delete=models.CASCADE,
        related_name="watchlist",
        verbose_name="Фильм"
    )

    class Meta:
        verbose_name = "Список для просмотра"
        verbose_name_plural = "Списки для просмотра"
        ordering = ["-id"]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "movie"],
                name="unique_watchlist"
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.movie.name}"
