from django.urls import path, include
from rest_framework.routers import DefaultRouter
from api.views.users import UserViewSet

router = DefaultRouter()
router.register(r'', UserViewSet, basename='user')

urlpatterns = [
    path('', include(router.urls)),
]
