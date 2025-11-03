from rest_framework import serializers
from genres.models import Genre


class GenreSerializer(serializers.ModelSerializer):
    """Сериализатор для модели Genre"""
    description = serializers.SerializerMethodField()

    class Meta:
        model = Genre
        fields = ('id', 'name', 'description', 'slug', 'color')
        read_only_fields = ('id', 'slug')

    def get_description(self, obj):
        # Можно добавить описание позже, если понадобится
        return f"Жанр: {obj.name}"
