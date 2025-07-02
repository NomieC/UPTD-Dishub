#!/bin/bash

echo "🔍 Checking deployment status..."

# Check if storage link exists
if [ -L "public/storage" ]; then
    echo "✅ Storage link exists"
    ls -la public/storage | head -3
else
    echo "❌ Storage link missing"
fi

# Check if migrations ran
echo "📋 Migration status:"
php artisan migrate:status | head -10

# Check Laravel version
echo "🚀 Laravel version:"
php artisan --version

# Check if key processes are running
echo "🔄 Running processes:"
ps aux | grep -E "(php|supervisor)" | grep -v grep

echo "✅ Deployment check completed"
