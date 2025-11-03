from django.contrib import admin

from favorites.models import Favorite


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    """Админка для избранного"""
    list_display = ('user', 'movie')
    list_filter = ('user', 'movie')
    search_fields = ('user__username', 'movie__name')

