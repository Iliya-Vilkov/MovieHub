from rest_framework import permissions


class IsOwnerOrReadOnly(permissions.BasePermission):
    """
    Разрешение на изменение объекта только владельцу.
    Остальные пользователи имеют доступ только на чтение.
    """
    
    def has_object_permission(self, request, view, obj):
        # Чтение разрешено всем
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Запись разрешена только владельцу
        return obj.author == request.user

