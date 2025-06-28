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

# 📦 Copy Composer files first
COPY composer.json composer.lock ./

# 🛠 Prepare necessary Laravel directories BEFORE composer install
RUN mkdir -p bootstrap/cache storage/framework/{cache,views,sessions} storage/logs \
    && chown -R www-data:www-data storage bootstrap/cache

# 🚀 Install PHP dependencies
RUN composer install --no-interaction --optimize-autoloader

# 🧠 Copy Laravel structure
COPY artisan ./
COPY app/ app/
COPY bootstrap/ bootstrap/
COPY config/ config/
COPY database/ database/
COPY routes/ routes/

# 🎨 Copy frontend + public assets
COPY package*.json vite.config.js ./
COPY resources/ resources/
COPY public/ public/

# 🔨 Install Node deps & build Vite assets
RUN npm install && npm run build

# ✅ Confirm Vite manifest exists
RUN echo "📄 Checking for manifest.json..." && ls -lah public/build && cat public/build/manifest.json || (echo "❌ NO MANIFEST FOUND" && exit 1)

# ⚙ Laravel setup
RUN php artisan config:clear

# 🔐 Set correct permissions
RUN chown -R www-data:www-data storage bootstrap/cache

# 📜 Supervisor config
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# 🌐 Expose port
EXPOSE 8000

# 🚀 Start services
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
