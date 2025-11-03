from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.shortcuts import get_object_or_404

from users.models import User
from subscriptions.models import Subscription
from api.serializers.users import UserSerializer, UserCreateSerializer, UserDetailSerializer
from api.permissions import IsOwnerOrReadOnly


class UserViewSet(viewsets.ModelViewSet):
    """ViewSet для работы с пользователями"""
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        elif self.action == 'retrieve':
            return UserDetailSerializer
        return UserSerializer
    
    def get_permissions(self):
        if self.action == 'me' or self.action == 'subscriptions' or self.action == 'subscribe':
            return [IsAuthenticated()]
        elif self.action == 'create':
            return [AllowAny()]
        return super().get_permissions()
    
    @action(detail=False, methods=['get'])
    def me(self, request):
        """Получить информацию о текущем пользователе"""
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def subscriptions(self, request):
        """Получить список авторов, на которых подписан пользователь"""
        subscriptions = Subscription.objects.filter(user=request.user)
        authors = [sub.author for sub in subscriptions]
        serializer = UserSerializer(authors, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post', 'delete'])
    def subscribe(self, request, pk=None):
        """Подписаться/отписаться на пользователя"""
        author = get_object_or_404(User, pk=pk)
        
        if request.method == 'POST':
            if author == request.user:
                return Response(
                    {'error': 'Нельзя подписаться на самого себя'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            subscription, created = Subscription.objects.get_or_create(
                user=request.user,
                author=author
            )
            
            if created:
                return Response(
                    {'message': f'Вы подписались на {author.username}'},
                    status=status.HTTP_201_CREATED
                )
            else:
                return Response(
                    {'message': f'Вы уже подписаны на {author.username}'},
                    status=status.HTTP_200_OK
                )
        
        elif request.method == 'DELETE':
            subscription = Subscription.objects.filter(
                user=request.user,
                author=author
            )
            if subscription.exists():
                subscription.delete()
                return Response(
                    {'message': f'Вы отписались от {author.username}'},
                    status=status.HTTP_200_OK
                )
            else:
                return Response(
                    {'error': 'Вы не подписаны на этого пользователя'},
                    status=status.HTTP_404_NOT_FOUND
                )

