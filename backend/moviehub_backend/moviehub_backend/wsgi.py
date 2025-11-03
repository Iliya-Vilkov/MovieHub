"""
Конфигурация WSGI для проекта moviehub_backend.

Она предоставляет возможность вызова WSGI в качестве переменной уровня модуля
с именем `application`.

Для получения дополнительной информации об этом файле см.
https://docs.djangoproject.com/en/5.2/howto/deployment/wsgi/
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'moviehub_backend.settings')

application = get_wsgi_application()