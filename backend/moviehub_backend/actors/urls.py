from django.urls import path, include
from rest_framework.routers import DefaultRouter
from api.views.actors import ActorViewSet

router = DefaultRouter()
router.register(r'', ActorViewSet, basename='actor')

urlpatterns = [
    path('', include(router.urls)),
]
