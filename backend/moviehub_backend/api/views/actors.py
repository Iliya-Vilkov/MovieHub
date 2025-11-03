from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from actors.models import Actor
from api.serializers.actors import ActorSerializer


class ActorViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet для чтения актёров (только чтение)"""
    queryset = Actor.objects.all()
    serializer_class = ActorSerializer
    permission_classes = [AllowAny]
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

