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
RUN chmod +x post-deploy.sh railway-post-deploy.sh

# 📜 Supervisor config
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# 🌐 Expose port for Laravel serve
EXPOSE 8000

# 🚀 Start Laravel via Supervisor (queue, schedule, app)
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
