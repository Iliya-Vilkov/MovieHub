from django.contrib import admin

from movies.models import Movie, MovieActor


@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    """Админка для фильмов"""
    list_display = ('name', 'author', 'year', 'director', 'rating', 'pub_date')
    list_filter = ('year', 'genres', 'movie_type')
    search_fields = ('name', 'description', 'director')
    filter_horizontal = ('genres',)


@admin.register(MovieActor)
class MovieActorAdmin(admin.ModelAdmin):
    """Админка для связи фильмов и актёров"""
    list_display = ('movie', 'actor', 'role')
    list_filter = ('movie', 'actor')

