from django.contrib import admin

from genres.models import Genre


@admin.register(Genre)
class GenreAdmin(admin.ModelAdmin):
    """Админка для жанров"""
    list_display = ('name', 'slug', 'color')
    list_filter = ('name',)
    search_fields = ('name', 'slug')
