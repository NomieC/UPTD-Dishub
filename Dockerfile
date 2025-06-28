# 🐘 Use official PHP 8.2 with FPM
FROM php:8.2-fpm

# 🧱 Install system dependencies
RUN apt-get update && apt-get install -y \
    git curl zip unzip nodejs npm supervisor \
    libpng-dev libjpeg-dev libfreetype6-dev \
    libzip-dev libpq-dev libxml2-dev libonig-dev libicu-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo pdo_pgsql zip exif pcntl gd intl

# 🎼 Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# 📁 Set working directory
WORKDIR /var/www/html

# 🧠 Copy minimal Laravel structure first
COPY artisan ./
COPY app/ app/
COPY bootstrap/ bootstrap/
COPY config/ config/
COPY database/ database/
COPY routes/ routes/

# 📦 Copy Composer files
COPY composer.json composer.lock ./

# 🛠 Ensure required Laravel dirs exist BEFORE composer install
RUN mkdir -p storage/framework/views storage/framework/cache storage/logs \
    && mkdir -p bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

# 🚀 Install PHP dependencies
RUN composer install --no-interaction --optimize-autoloader

# 🎨 Copy frontend & public assets
COPY package*.json vite.config.js ./
COPY resources/ resources/
COPY public/ public/

# 🔨 Build Vite assets
RUN npm install && npm run build

# ✅ Check manifest
RUN echo "📄 Checking for manifest.json..." && ls -lah public/build && cat public/build/manifest.json || echo "❌ NO MANIFEST FOUND"

# ⚙ Laravel setup (keep this AFTER all files are in place)
RUN php artisan config:clear

# 🔐 Fix permissions
RUN chown -R www-data:www-data storage bootstrap/cache

# 📜 Supervisor config
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# 🌐 Expose port
EXPOSE 8000

# 🚀 Start services
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
