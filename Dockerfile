FROM php:8.2-fpm

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git curl zip unzip nodejs npm supervisor \
    libpng-dev libjpeg-dev libfreetype6-dev \
    libzip-dev libpq-dev libxml2-dev libonig-dev libicu-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo pdo_pgsql zip exif pcntl gd intl

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Copy only files needed for npm install first to cache better
COPY package*.json vite.config.js ./
COPY resources resources
COPY public public
RUN npm install

# Copy the rest of the application
COPY . .

# Build assets
RUN npm run build

# Laravel setup
RUN composer install --no-interaction --optimize-autoloader \
    && php artisan config:clear \
    && php artisan migrate --force

# Verify manifest.json
RUN echo "📄 Checking for manifest.json..." && ls -lah public/build && cat public/build/manifest.json || echo "❌ No manifest found"

# Set permissions
RUN chown -R www-data:www-data storage bootstrap/cache

# Supervisord
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 8000

CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
