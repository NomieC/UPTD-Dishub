#!/bin/bash

echo "🚀 Starting Railway deployment..."

# Ensure Node.js version
echo "📋 Node.js version: $(node --version)"
echo "📋 NPM version: $(npm --version)"

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Build frontend
echo "🏗️ Building frontend assets..."
NODE_ENV=production npm run build

# Check if manifest exists
if [ ! -f "public/build/manifest.json" ]; then
    echo "❌ Manifest not found! Build failed."
    echo "📁 Build directory contents:"
    ls -la public/build/ || echo "Build directory does not exist"
    exit 1
else
    echo "✅ Manifest generated successfully!"
    echo "📄 Manifest preview:"
    head -5 public/build/manifest.json
fi

echo "🎉 Deployment preparation completed!"
