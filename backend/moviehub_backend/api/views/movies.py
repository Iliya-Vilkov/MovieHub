from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAuthenticatedOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend

from movies.models import Movie
from favorites.models import Favorite
from watchlist.models import Watchlist
from api.serializers.movies import MovieSerializer, MovieCreateSerializer
from api.permissions import IsOwnerOrReadOnly


class MovieViewSet(viewsets.ModelViewSet):
    """ViewSet для работы с фильмами"""
    queryset = Movie.objects.all().select_related('author').prefetch_related('genres', 'actors')
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['genres', 'actors', 'year', 'rating']
    search_fields = ['name', 'description']
    ordering_fields = ['pub_date', 'rating', 'year']
    ordering = ['-pub_date']
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return MovieCreateSerializer
        return MovieSerializer
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
    
    def get_permissions(self):
        if self.action in ['destroy', 'update', 'partial_update']:
            return [IsOwnerOrReadOnly()]
        return super().get_permissions()
    
    @action(detail=True, methods=['post', 'delete'], permission_classes=[IsAuthenticated])
    def favorite(self, request, pk=None):
        """Добавить/удалить фильм из избранного"""
        movie = self.get_object()
        
        if request.method == 'POST':
            favorite, created = Favorite.objects.get_or_create(
                user=request.user,
                movie=movie
            )
            if created:
                return Response(
                    {'message': 'Фильм добавлен в избранное'},
                    status=status.HTTP_201_CREATED
                )
            else:
                return Response(
                    {'message': 'Фильм уже в избранном'},
                    status=status.HTTP_200_OK
                )
        
        elif request.method == 'DELETE':
            favorite = Favorite.objects.filter(
                user=request.user,
                movie=movie
            )
            if favorite.exists():
                favorite.delete()
                return Response(
                    {'message': 'Фильм удален из избранного'},
                    status=status.HTTP_200_OK
                )
            else:
                return Response(
                    {'error': 'Фильм не найден в избранном'},
                    status=status.HTTP_404_NOT_FOUND
                )
    
    @action(detail=True, methods=['post', 'delete'], permission_classes=[IsAuthenticated])
    def watchlist(self, request, pk=None):
        """Добавить/удалить фильм в список просмотра"""
        movie = self.get_object()
        
        if request.method == 'POST':
            watchlist_item, created = Watchlist.objects.get_or_create(
                user=request.user,
                movie=movie
            )
            if created:
                return Response(
                    {'message': 'Фильм добавлен в список просмотра'},
                    status=status.HTTP_201_CREATED
                )
            else:
                return Response(
                    {'message': 'Фильм уже в списке просмотра'},
                    status=status.HTTP_200_OK
                )
        
        elif request.method == 'DELETE':
            watchlist_item = Watchlist.objects.filter(
                user=request.user,
                movie=movie
            )
            if watchlist_item.exists():
                watchlist_item.delete()
                return Response(
                    {'message': 'Фильм удален из списка просмотра'},
                    status=status.HTTP_200_OK
                )
            else:
                return Response(
                    {'error': 'Фильм не найден в списке просмотра'},
                    status=status.HTTP_404_NOT_FOUND
                )

