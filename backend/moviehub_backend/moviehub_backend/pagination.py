from rest_framework.pagination import PageNumberPagination


class CustomPageNumberPagination(PageNumberPagination):
    """
    Кастомный пагинатор с переопределенным названием поля для количества
    результатов. Согласно спецификации API, поле должно называться 'limit'
    вместо 'count'.
    """
    page_size_query_param = 'limit'
    page_size = 10
    max_page_size = 100
