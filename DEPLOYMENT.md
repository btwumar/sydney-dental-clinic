# Deployment Guide

This guide covers deploying the Sydney Dental Aesthetics and Implants website to production.

## Prerequisites

- A Supabase project with database schema applied
- Domain name (optional, for custom domain)
- SSL certificate (handled automatically by most platforms)

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest and most performant option for Next.js applications.

#### Step 1: Prepare Your Code

1. Ensure all changes are committed to Git
2. Push your repository to GitHub

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure build settings (usually auto-detected):
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

#### Step 3: Add Environment Variables

In Vercel project settings > Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### Step 4: Deploy

Click "Deploy". Vercel will:
- Build your application
- Run tests (if configured)
- Deploy to a preview URL
- Provide a production URL

#### Step 5: Custom Domain (Optional)

1. In Vercel project settings > Domains
2. Add your custom domain (e.g., sdai.com.au)
3. Update DNS records as instructed by Vercel
4. Wait for SSL certificate to be issued

### Option 2: Netlify

#### Step 1: Build Configuration

Create `netlify.toml` in your project root:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

#### Step 2: Deploy

1. Go to [netlify.com](https://netlify.com)
2. "Add new site" > "Import an existing project"
3. Connect to your GitHub repository
4. Add environment variables
5. Deploy

### Option 3: Railway

#### Step 1: Deploy

1. Go to [railway.app](https://railway.app)
2. "New Project" > "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables
5. Railway will auto-detect Next.js and deploy

### Option 4: Self-Hosted (VPS/Dedicated Server)

#### Step 1: Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx
```

#### Step 2: Deploy Application

```bash
# Clone repository
git clone <your-repo-url>
cd sydney-dental-clinic

# Install dependencies
npm install

# Build application
npm run build

# Start with PM2
pm2 start npm --name "dental-clinic" -- start
pm2 save
pm2 startup
```

#### Step 3: Configure Nginx

Create `/etc/nginx/sites-available/dental-clinic`:

```nginx
server {
    listen 80;
    server_name sdai.com.au www.sdai.com.au;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/dental-clinic /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 4: SSL with Let's Encrypt

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d sdai.com.au -d www.sdai.com.au
```

## Post-Deployment Checklist

### Database

- [ ] Supabase project is created
- [ ] Database schema is applied (`database/schema.sql`)
- [ ] RLS policies are configured
- [ ] Admin user is created
- [ ] Environment variables are set

### Security

- [ ] HTTPS is enabled
- [ ] Environment variables are not exposed
- [ ] Admin password is strong
- [ ] API keys are restricted
- [ ] Rate limiting is configured (if needed)

### Performance

- [ ] Images are optimized
- [ ] CDN is configured
- [ ] Caching is enabled
- [ ] Bundle size is optimized
- [ ] Core Web Vitals are passing

### SEO

- [ ] Meta tags are configured
- [ ] Structured data is added
- [ ] Sitemap is generated
- [ ] Robots.txt is configured
- [ ] Google Analytics is added (if needed)

### Functionality

- [ ] Booking system works
- [ ] Contact form submits
- [ ] Admin dashboard accessible
- [ ] Email notifications work (if configured)
- [ ] All pages load correctly

## Monitoring

### Vercel Analytics

Vercel provides built-in analytics. Enable in project settings.

### Uptime Monitoring

Use services like:
- UptimeRobot
- Pingdom
- StatusCake

### Error Tracking

Consider adding:
- Sentry
- LogRocket
- Vercel Logs

## Backup Strategy

### Database Backups

Supabase provides automatic backups. Configure:
- Daily backups
- Point-in-time recovery
- Backup retention period

### Code Backups

- Git repository (GitHub/GitLab)
- Regular commits
- Tag releases

## Scaling

### When to Scale Up

Consider upgrading when:
- Average response time > 2s
- Error rate > 1%
- Database connections near limit
- Memory usage > 80%

### Scaling Options

1. **Vercel Pro**: More bandwidth, faster builds
2. **Supabase Pro**: More database connections, larger storage
3. **CDN**: Cloudflare, AWS CloudFront
4. **Load Balancing**: Multiple instances behind load balancer

## Troubleshooting

### Build Failures

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Database Connection Issues

- Check Supabase URL and anon key
- Verify RLS policies
- Check network connectivity
- Review Supabase logs

### Environment Variables Not Loading

- Restart the application
- Verify variable names match exactly
- Check platform-specific variable naming

## Support

For deployment issues:
- Check platform documentation
- Review error logs
- Contact platform support
- Open GitHub issue

---

Last updated: 2024
