from django.db import models


class Actor(models.Model):
    """Модель актёра"""
    name = models.CharField(
        verbose_name="Имя актёра",
        max_length=128,
        unique=True,
        help_text="Полное имя актёра"
    )
    birth_date = models.DateField(
        verbose_name="Дата рождения",
        null=True,
        blank=True,
        help_text="Дата рождения актёра"
    )
    biography = models.TextField(
        verbose_name="Биография",
        blank=True,
        help_text="Биография актёра"
    )
    photo = models.ImageField(
        verbose_name="Фото актёра",
        upload_to="actors/",
        null=True,
        blank=True,
        help_text="Фото актёра"
    )

    class Meta:
        verbose_name = "Актёр"
        verbose_name_plural = "Актёры"
        ordering = ["name"]
        constraints = [
            models.UniqueConstraint(
                fields=["name"],
                name="unique_actor"
            )
        ]

    def __str__(self):
        return self.name
