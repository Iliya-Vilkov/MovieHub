from rest_framework import serializers
from movies.models import Movie
from api.serializers.actors import ActorSerializer
from api.serializers.genres import GenreSerializer
from api.serializers.users import UserSerializer


class MovieSerializer(serializers.ModelSerializer):
    """Сериализатор для модели Movie"""
    author = UserSerializer(read_only=True)
    actors = serializers.SerializerMethodField()
    genres = serializers.SerializerMethodField()
    poster = serializers.SerializerMethodField()
    title = serializers.CharField(source='name')
    release_date = serializers.SerializerMethodField()
    is_favorite = serializers.SerializerMethodField()
    is_in_watchlist = serializers.SerializerMethodField()

    class Meta:
        model = Movie
        fields = ('id', 'title', 'description', 'poster', 'release_date',
                  'rating', 'genres', 'actors', 'author', 'pub_date',
                  'is_favorite', 'is_in_watchlist')
        read_only_fields = ('id', 'author', 'pub_date')

    def get_poster(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None

    def get_release_date(self, obj):
        # Конвертируем year в дату (1 января указанного года)
        from datetime import date
        if obj.year:
            return date(obj.year, 1, 1).isoformat()
        return None

    def to_representation(self, instance):
        """Добавляем pub_date в представление"""
        data = super().to_representation(instance)
        data['created_at'] = instance.pub_date.isoformat()
        data['updated_at'] = instance.pub_date.isoformat()
        return data

    def get_genres(self, obj):
        return GenreSerializer(
            obj.genres.all(), many=True, context=self.context
        ).data

    def get_actors(self, obj):
        return ActorSerializer(
            obj.actors.all(), many=True, context=self.context
        ).data

    def get_is_favorite(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.favorites.filter(user=request.user).exists()
        return False

    def get_is_in_watchlist(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.watchlist.filter(user=request.user).exists()
        return False


class MovieCreateSerializer(serializers.ModelSerializer):
    """Сериализатор для создания/обновления фильма"""
    title = serializers.CharField(source='name', max_length=200)
    release_date = serializers.DateField(write_only=True)
    genre_ids = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )
    actor_ids = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )
    poster = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = Movie
        fields = ('title', 'description', 'poster', 'release_date',
                  'rating', 'genre_ids', 'actor_ids')

    def create(self, validated_data):
        genre_ids = validated_data.pop('genre_ids', [])
        actor_ids = validated_data.pop('actor_ids', [])
        release_date = validated_data.pop('release_date', None)
        poster = validated_data.pop('poster', None)

        if release_date:
            validated_data['year'] = release_date.year

        if poster:
            validated_data['image'] = poster

        movie = Movie.objects.create(
            author=self.context['request'].user,
            **validated_data
        )
        if genre_ids:
            movie.genres.set(genre_ids)

        if actor_ids:
            movie.actors.set(actor_ids)

        return movie

    def update(self, instance, validated_data):
        genre_ids = validated_data.pop('genre_ids', None)
        actor_ids = validated_data.pop('actor_ids', None)
        release_date = validated_data.pop('release_date', None)
        poster = validated_data.pop('poster', None)
        if release_date:
            validated_data['year'] = release_date.year
        if poster:
            validated_data['image'] = poster

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if genre_ids is not None:
            instance.genres.set(genre_ids)
        if actor_ids is not None:
            instance.actors.set(actor_ids)
        return instance
