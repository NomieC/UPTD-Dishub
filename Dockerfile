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

# 🧠 Copy Laravel structure BEFORE running composer
COPY artisan ./
COPY app/ app/
COPY bootstrap/ bootstrap/
COPY config/ config/
COPY database/ database/
COPY routes/ routes/

# 📦 Copy Composer files
COPY composer.json composer.lock ./

# 🛠 Prepare required Laravel directories BEFORE composer install
RUN mkdir -p bootstrap/cache storage/framework/{cache,views,sessions} storage/logs \
    && chown -R www-data:www-data storage bootstrap/cache

# 🚀 Install PHP dependencies (now Laravel structure exists)
RUN composer install --no-interaction --optimize-autoloader

# 🎨 Copy frontend & public assets
COPY package*.json vite.config.js ./
COPY resources/ resources/
COPY public/ public/

# 🔨 Install Node deps & build Vite assets
RUN npm install && npm run build

# ✅ Confirm Vite manifest exists
RUN echo "📄 Checking for manifest.json..." && ls -lah public/build && cat public/build/manifest.json || (echo "❌ NO MANIFEST FOUND" && exit 1)

# ⚙ Laravel config clear
RUN php artisan config:clear

# 🔐 Set final permissions
RUN chown -R www-data:www-data storage bootstrap/cache

# 📜 Supervisor config
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# 🌐 Expose port
EXPOSE 8000

# 🚀 Start Laravel + queue + scheduler
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
