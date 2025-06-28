#!/bin/bash

echo "🚀 Running post-deployment tasks..."

php artisan migrate --force
php artisan db:seed --force
php artisan permission:sync
php artisan storage:link

echo "✅ Post-deployment tasks completed."