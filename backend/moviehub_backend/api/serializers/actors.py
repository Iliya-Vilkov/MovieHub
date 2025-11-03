from rest_framework import serializers
from actors.models import Actor


class ActorSerializer(serializers.ModelSerializer):
    """Сериализатор для модели Actor"""
    photo = serializers.SerializerMethodField()
    bio = serializers.CharField(source='biography', required=False)
    birth_date = serializers.DateField(required=False, allow_null=True)

    class Meta:
        model = Actor
        fields = ('id', 'name', 'bio', 'photo', 'birth_date')
        read_only_fields = ('id',)

    def get_photo(self, obj):
        if obj.photo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.photo.url)
            return obj.photo.url
        return None
