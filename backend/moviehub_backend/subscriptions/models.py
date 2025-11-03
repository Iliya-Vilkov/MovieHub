from django.db import models
from users.models import User


class Subscription(models.Model):
    """Модель подписок пользователей"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="subscriptions",
        verbose_name="Пользователь"
    )
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="subscribers",
        verbose_name="Автор"
    )

    class Meta:
        verbose_name = "Подписка"
        verbose_name_plural = "Подписки"
        ordering = ["-id"]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "author"],
                name="unique_subscription"
            ),
            models.CheckConstraint(
                check=~models.Q(user=models.F("author")),
                name="no_self_subscription"
            )
        ]

    def __str__(self):
        return f"{self.user.username} подписан на {self.author.username}"
