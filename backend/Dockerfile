FROM python:3.12-slim

WORKDIR /app

RUN pip install --upgrade pip

COPY moviehub_backend/requirements.txt /app/

RUN pip install -r requirements.txt --no-cache-dir

COPY moviehub_backend/ /app/

CMD ["gunicorn", "moviehub_backend.wsgi:application", "--bind", "0.0.0.0:8000"]

