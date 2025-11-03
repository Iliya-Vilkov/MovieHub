from django.contrib import admin

from watchlist.models import Watchlist


@admin.register(Watchlist)
class WatchlistAdmin(admin.ModelAdmin):
    """Админка для списка просмотра"""
    list_display = ('user', 'movie')
    list_filter = ('user', 'movie')
    search_fields = ('user__username', 'movie__name')
