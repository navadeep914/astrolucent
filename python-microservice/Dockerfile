# --- Stage 1: Use an official Python runtime as a parent image ---
# Using a "slim" version keeps the final image size smaller.
FROM python:3.11-slim

# --- Set the working directory inside the container ---
# All subsequent commands will be run from this directory.
WORKDIR /app

# --- Install dependencies ---
# Copy the requirements file first to leverage Docker's layer caching.
# If requirements.txt doesn't change, Docker won't reinstall dependencies on every build.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# --- Copy the application code ---
# Copy the 'app' directory from your project into the container's '/app' directory.
COPY ./app ./app

# --- Expose the port the app runs on ---
# This tells Docker that the container listens on port 8000.
EXPOSE 8000

# --- Define the command to run the application ---
# This command starts the Uvicorn server.
# Using "0.0.0.0" as the host makes the server accessible from outside the container.
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]