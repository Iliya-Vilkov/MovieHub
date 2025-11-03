from api.views.auth import CustomAuthTokenView, CustomLogoutView
from api.views.users import UserViewSet
from api.views.movies import MovieViewSet
from api.views.actors import ActorViewSet
from api.views.genres import GenreViewSet

__all__ = [
    'CustomAuthTokenView',
    'CustomLogoutView',
    'UserViewSet',
    'MovieViewSet',
    'ActorViewSet',
    'GenreViewSet',
]
