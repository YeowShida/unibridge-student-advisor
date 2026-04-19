FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# This is the single source of truth for the port
CMD python -m uvicorn main:app --host 0.0.0.0 --port 8080