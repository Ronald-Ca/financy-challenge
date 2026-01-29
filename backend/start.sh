#!/bin/sh
set -e

echo "Checking database..."

if [ ! -f /app/data/financy.db ]; then
  echo "Database not found. Running migrations..."
  npx prisma migrate deploy || {
    echo "Migration failed, trying db push..."
    npx prisma db push --accept-data-loss || {
      echo "Database setup failed, but continuing..."
    }
  }
else
  echo "Database exists. Running migrations..."
  npx prisma migrate deploy || {
    echo "Migration failed, but continuing with existing database..."
  }
fi

echo "Starting server..."
exec node dist/index.js

