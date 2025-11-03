from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from genres.models import Genre
from api.serializers.genres import GenreSerializer


class GenreViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet для чтения жанров (только чтение)"""
    queryset = Genre.objects.all()
    serializer_class = GenreSerializer
    permission_classes = [AllowAny]

