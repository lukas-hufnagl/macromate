# ── MacroMate Backend ──
FROM python:3.14-slim AS backend

WORKDIR /app

# psycopg[binary] bringt libpq als Wheel mit – keine apt-Pakete nötig.
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ .

EXPOSE 8000

# Production: gunicorn mit uvicorn workers.
# --forwarded-allow-ips: X-Forwarded-For von nginx übernehmen, damit das
# Rate-Limit pro echtem Client greift statt für alle gemeinsam (nginx-IP).
# Sicher, weil das Backend in Produktion nur über nginx erreichbar ist.
CMD ["gunicorn", "app.main:app", \
     "--worker-class", "uvicorn.workers.UvicornWorker", \
     "--workers", "4", \
     "--bind", "0.0.0.0:8000", \
     "--forwarded-allow-ips", "*", \
     "--access-logfile", "-", \
     "--error-logfile", "-"]

# ── MacroMate Frontend (Build → Nginx) ──
FROM node:22-alpine AS frontend-build

WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ .
RUN npm run build

FROM nginx:alpine AS frontend
COPY --from=frontend-build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
