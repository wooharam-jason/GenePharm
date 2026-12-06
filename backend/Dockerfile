FROM python:3.11-slim
WORKDIR /app
COPY backend/ ./backend/
ENV PYTHONUNBUFFERED=1
EXPOSE 8080
CMD ["python3", "backend/server.py", "--api-only", "--host", "0.0.0.0"]

