# 🚂 Railway Deployment Guide

## Overview
This Laravel application is configured for automatic deployment to Railway using Docker.

## Deployment Process

### 1. Automatic Deployment
Simply push your code to the main branch:
```bash
git add .
git commit -m "Your changes"
git push origin main
```

Railway will automatically:
1. **Build** the Docker container
2. **Run** post-deployment tasks
3. **Start** the application services

### 2. Post-Deployment Tasks
The `railway-post-deploy.sh` script automatically runs:
- ✅ Database migrations (safe - keeps existing data)
- ✅ Database seeding (safe - only adds new data)
- ✅ Permission synchronization
- ✅ Storage link creation
- ✅ Cache clearing

### 3. Application Services
Supervisor manages three processes:
- **Web Server**: Handles HTTP requests (port 8000)
- **Queue Worker**: Processes background jobs
- **Scheduler**: Runs scheduled tasks every minute

## Files Involved

| File | Purpose |
|------|---------|
| `Dockerfile` | Builds the application container |
| `railway.toml` | Railway deployment configuration |
| `railway-post-deploy.sh` | Post-deployment setup tasks |
| `supervisord.conf` | Process management configuration |

## Data Safety
- **Migrations**: Only add new tables/columns, never delete data
- **Seeding**: Only adds data if it doesn't already exist
- **Your production data is always safe**

## Monitoring
- Railway provides automatic health checks
- Failed processes are automatically restarted
- Logs are available in Railway dashboard

## Troubleshooting
If deployment fails:
1. Check Railway logs for error messages
2. Verify database connection settings
3. Ensure all environment variables are set
4. Check that migrations run successfully

## Environment Variables
Set these in Railway dashboard:
- `APP_KEY` - Laravel application key
- `DB_CONNECTION` - Database connection type
- `DB_HOST` - Database host
- `DB_DATABASE` - Database name
- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password
- Other Laravel environment variables as needed
