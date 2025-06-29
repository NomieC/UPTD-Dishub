#!/bin/bash

# Exit on any error
set -e

echo "🚀 Running post-deployment tasks..."
echo "📁 Current directory: $(pwd)"
echo "🌍 Environment: ${APP_ENV:-production}"

# Ensure we're in the correct directory
cd /var/www/html

echo "📋 Checking Laravel installation..."
php artisan --version

echo "🗄️ Running database migrations..."
php artisan migrate --force || {
    echo "❌ Migration failed"
    exit 1
}

echo "🌱 Seeding database..."
php artisan db:seed --force || {
    echo "⚠️ Seeding failed, but continuing..."
}

echo "🔐 Syncing permissions..."
php artisan permission:sync || {
    echo "⚠️ Permission sync failed, but continuing..."
}

echo "🔗 Creating storage link..."
# Remove existing link if it exists
if [ -L public/storage ]; then
    echo "🗑️ Removing existing storage link..."
    rm public/storage
fi

php artisan storage:link || {
    echo "❌ Storage link failed"
    exit 1
}

echo "📁 Verifying storage link..."
if [ -L public/storage ]; then
    echo "✅ Storage link created successfully"
    ls -la public/storage
else
    echo "❌ Storage link verification failed"
    exit 1
fi

echo "🧹 Clearing caches..."
php artisan config:clear || echo "⚠️ Config clear failed"
php artisan cache:clear || echo "⚠️ Cache clear failed"
php artisan route:clear || echo "⚠️ Route clear failed"
php artisan view:clear || echo "⚠️ View clear failed"

echo "✅ Post-deployment tasks completed successfully!"
