from django.contrib import admin

from actors.models import Actor


@admin.register(Actor)
class ActorAdmin(admin.ModelAdmin):
    """Админка для актёров"""
    list_display = ('name', 'birth_date')
    list_filter = ('birth_date',)
    search_fields = ('name', 'biography')
