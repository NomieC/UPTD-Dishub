# Use official PHP image with FPM
FROM php:8.2-fpm

# Install system dependencies
RUN apt-get update && apt-get install -y \
    libzip-dev libpng-dev libjpeg-dev libfreetype6-dev libxml2-dev libonig-dev libicu-dev \
    unzip git curl libpq-dev nodejs npm cron supervisor \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo pdo_pgsql zip exif pcntl gd intl

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Set working directory
WORKDIR /var/www/html

# Copy project files
COPY . .
ADD vite.config.js /var/www/html/vite.config.js
ADD resources/js/app.jsx /var/www/html/resources/js/app.jsx

# Install PHP dependencies
RUN composer install --no-interaction --optimize-autoloader

# Install Node dependencies and build Vite assets
RUN npm install && npm run build
RUN ls -lah public/build

RUN echo "🔍 Listing build output..." && ls -lah public/build
RUN echo "📄 Checking for manifest.json..." && cat public/build/manifest.json || echo "❌ No manifest found"

RUN php artisan config:clear
RUN php artisan route:clear
RUN php artisan view:clear

# Laravel optimizations
# RUN php artisan config:cache
# RUN php artisan route:cache
# RUN php artisan view:cache

# Permissions
RUN chown -R www-data:www-data storage bootstrap/cache

# Copy supervisord config
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Expose port
EXPOSE 8000

# Start all services
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
