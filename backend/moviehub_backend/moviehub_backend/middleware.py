"""
Middleware для отключения CSRF для API запросов.
"""
from django.utils.deprecation import MiddlewareMixin


class DisableCSRFForAPI(MiddlewareMixin):
    """
    Middleware для отключения CSRF проверки для всех API запросов.
    DRF использует Token Authentication, поэтому CSRF не требуется.
    """

    def process_request(self, request):
        # Отключаем CSRF для всех путей начинающихся с /api/
        if request.path.startswith('/api/'):
            setattr(request, '_dont_enforce_csrf_checks', True)

        return None
