# Docker Usage — Lab 10 Backend

## Build & Run Standalone Container
```bash
docker build -t lab10-backend .
docker run --env-file .env -p 5000:5000 lab10-backend
```

## Run Backend + MongoDB with Docker Compose
```bash
docker compose up --build
```
