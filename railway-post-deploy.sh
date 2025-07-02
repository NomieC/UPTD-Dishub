#!/bin/bash

# Railway-specific post-deploy script
# This runs directly on Railway after container deployment

set -e

echo "🚂 Railway Post-Deploy Script Starting..."

# Check if we're in Railway environment
if [ -z "$RAILWAY_ENVIRONMENT" ]; then
    echo "⚠️ Not running in Railway environment"
    exit 1
fi

echo "🌍 Railway Environment: $RAILWAY_ENVIRONMENT"
echo "📁 Working Directory: $(pwd)"

# Ensure Laravel is accessible
if ! command -v php &> /dev/null; then
    echo "❌ PHP not found"
    exit 1
fi

# Check if Laravel is properly installed
if [ ! -f "artisan" ]; then
    echo "❌ Laravel artisan not found in $(pwd)"
    exit 1
fi

echo "📋 Laravel Version:"
php artisan --version

echo "🔌 Checking database connection..."
# Wait for database to be ready
max_attempts=30
attempt=1
while [ $attempt -le $max_attempts ]; do
    if php artisan migrate:status &>/dev/null; then
        echo "✅ Database connection established"
        break
    else
        echo "⏳ Waiting for database... (attempt $attempt/$max_attempts)"
        sleep 2
        attempt=$((attempt + 1))
    fi
done

if [ $attempt -gt $max_attempts ]; then
    echo "❌ Database connection failed after $max_attempts attempts"
    exit 1
fi

echo "🗄️ Running migrations..."
php artisan migrate --force

echo "🌱 Running database seeders..."
php artisan db:seed --force || echo "⚠️ Seeding failed, but continuing..."

echo "🔐 Syncing permissions..."
php artisan permission:sync || echo "⚠️ Permission sync failed, but continuing..."

echo "🔗 Setting up storage link..."
# Force remove existing link if it exists
[ -L "public/storage" ] && rm -f public/storage
php artisan storage:link

echo "📁 Verifying storage link..."
if [ -L "public/storage" ]; then
    echo "✅ Storage link verified"
    ls -la public/storage | head -5
else
    echo "❌ Storage link failed"
    exit 1
fi

echo "🧹 Clearing application caches..."
php artisan config:clear || echo "⚠️ Config clear failed"
php artisan cache:clear || echo "⚠️ Cache clear failed"
php artisan route:clear || echo "⚠️ Route clear failed"
php artisan view:clear || echo "⚠️ View clear failed"

echo "✅ Railway post-deploy completed successfully!"
