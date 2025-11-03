"""
Настройка URL-адресов для проекта moviehub_backend.

Список "urlpatterns" перенаправляет URL-адреса на просмотры. Для получения
дополнительной информации, пожалуйста, смотрите:
 https://docs.djangoproject.com/en/5.2/topics/http/urls/
"""
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

from api.views.auth import CustomAuthTokenView, CustomLogoutView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/token/login/', CustomAuthTokenView.as_view()),
    path('api/auth/token/logout/', CustomLogoutView.as_view()),
    path('api/users/', include('users.urls')),
    path('api/movies/', include('movies.urls')),
    path('api/watchlist/', include('watchlist.urls')),
    path('api/actors/', include('actors.urls')),
    path('api/genres/', include('genres.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL,
                          document_root=settings.MEDIA_ROOT)
