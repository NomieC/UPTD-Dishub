# 🐘 Use official PHP 8.2 with FPM
FROM php:8.2-fpm

# 🧱 Install system dependencies
RUN apt-get update && apt-get install -y \
    git curl zip unzip supervisor \
    libpng-dev libjpeg-dev libfreetype6-dev \
    libzip-dev libpq-dev libxml2-dev libonig-dev libicu-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo pdo_pgsql zip exif pcntl gd intl

# 📦 Install Node.js 22.x (same as your local version)
RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs

# 🎼 Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# 📁 Set working directory
WORKDIR /var/www/html

# 🧠 Copy the entire Laravel app
COPY . .

# 🛠 Prepare Laravel directories
RUN mkdir -p storage/framework/{cache,sessions,views} storage/logs bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

# 🚀 Install PHP dependencies
RUN composer install --no-interaction --optimize-autoloader

# 🔨 Build frontend with verbose output
RUN echo "📋 Node version: $(node --version)" && \
    echo "📋 NPM version: $(npm --version)" && \
    npm ci --only=production=false && \
    echo "🏗️ Starting Vite build..." && \
    NODE_ENV=production npm run build && \
    echo "✅ Build completed, checking manifest..." && \
    ls -la public/build/ || echo "⚠️  Build directory not found"

# 🔧 Fix manifest.json location for Railway
RUN echo "🔍 Looking for manifest files..." && \
    find public/build -name "manifest.json" -type f && \
    if [ -f public/build/.vite/manifest.json ]; then \
    echo "📋 Found manifest in .vite directory, copying to build root..."; \
    cp public/build/.vite/manifest.json public/build/manifest.json; \
    echo "✅ Manifest copied successfully"; \
    elif [ -f public/build/manifest.json ]; then \
    echo "✅ Manifest already in correct location"; \
    else \
    echo "❌ No manifest found in expected locations"; \
    echo "📁 Contents of public/build:"; \
    ls -la public/build/; \
    echo "📁 Searching for any manifest files:"; \
    find public/build -name "*manifest*" -type f || echo "No manifest files found"; \
    exit 1; \
    fi

# ✅ Check Vite manifest
RUN if [ ! -f public/build/manifest.json ]; then \
    echo "❌ MANIFEST NOT FOUND - Build failed!"; \
    echo "📁 Contents of public/build:"; \
    ls -la public/build/ || echo "Directory does not exist"; \
    exit 1; \
    else \
    echo "✅ Manifest found successfully"; \
    head -10 public/build/manifest.json; \
    fi

# 🔐 Set correct permissions again
RUN chown -R www-data:www-data storage bootstrap/cache

# 📜 Make deployment scripts executable
RUN chmod +x post-deploy.sh railway-post-deploy.sh check-deployment.sh

# 🔧 Create entrypoint script that runs post-deploy tasks before starting supervisor
RUN echo '#!/bin/bash\nset -e\necho "🚀 Container starting - running post-deployment tasks..."\n\n# Run post-deployment script\nif [ -f "/var/www/html/railway-post-deploy.sh" ]; then\n    echo "📜 Running railway-post-deploy.sh..."\n    bash /var/www/html/railway-post-deploy.sh\nelse\n    echo "⚠️ railway-post-deploy.sh not found, running basic post-deploy..."\n    bash /var/www/html/post-deploy.sh\nfi\n\necho "✅ Post-deployment tasks completed"\necho "🎯 Starting supervisor..."\n\n# Start supervisor\nexec "/usr/bin/supervisord" "-c" "/etc/supervisor/conf.d/supervisord.conf"' > /usr/local/bin/entrypoint.sh \
    && chmod +x /usr/local/bin/entrypoint.sh

# 📜 Supervisor config
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# 🌐 Expose port for Laravel serve
EXPOSE 8000

# 🚀 Use entrypoint script that runs post-deploy then supervisor
CMD ["/usr/local/bin/entrypoint.sh"]
