# Deployment Guide

This guide covers deploying the AP2 Protocol Interactive visualization to various hosting platforms.

## 📦 Build for Production

Before deploying, create a production build:

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## 🚀 Deployment Options

### 1. Vercel (Recommended)

**Easiest deployment with automatic builds from GitHub**

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Configure build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click "Deploy"

**CLI Deployment:**
```bash
npm install -g vercel
vercel
```

### 2. Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

**CLI Deployment:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### 3. GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/ap2-trusted-graph",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/ap2-trusted-graph/',
  // ... rest of config
})
```

4. Deploy:
```bash
npm run deploy
```

### 4. Cloudflare Pages

1. Push your code to GitHub
2. Visit [pages.cloudflare.com](https://pages.cloudflare.com)
3. Click "Create a project"
4. Select your repository
5. Configure:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click "Save and Deploy"

### 5. AWS S3 + CloudFront

1. Build the project:
```bash
npm run build
```

2. Create an S3 bucket and enable static website hosting

3. Upload `dist/` contents to S3:
```bash
aws s3 sync dist/ s3://your-bucket-name
```

4. Create CloudFront distribution pointing to your S3 bucket

5. Update CloudFront with custom error responses for SPA routing

### 6. Docker

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**nginx.conf:**
```nginx
server {
  listen 80;
  server_name localhost;
  root /usr/share/nginx/html;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

**Build and run:**
```bash
docker build -t ap2-interactive .
docker run -p 8080:80 ap2-interactive
```

## ⚙️ Environment Variables

If you need environment variables in production:

1. Create `.env.production`:
```bash
VITE_API_URL=https://api.production.com
```

2. The hosting platform will inject these at build time

## 🔧 Build Optimization Tips

### Reduce Bundle Size
- Remove unused dependencies
- Use dynamic imports for large components
- Optimize images (use WebP format)

### Performance
- Enable gzip compression
- Use CDN for static assets
- Implement lazy loading

### SEO
- Add meta tags in `index.html`
- Generate sitemap.xml
- Add robots.txt

## 📊 Monitoring

After deployment, consider adding:

- **Analytics**: Google Analytics, Plausible
- **Error Tracking**: Sentry
- **Performance Monitoring**: Lighthouse CI

## 🔄 Continuous Deployment

Set up automatic deployments:

1. **GitHub Actions** for automated testing and deployment
2. **Vercel/Netlify** auto-deploy on push to main
3. **Preview deployments** for pull requests

## 🧪 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build locally: `npm run preview`
- [ ] Update `README.md` with live demo URL
- [ ] Configure custom domain (if applicable)
- [ ] Set up HTTPS (most platforms do this automatically)
- [ ] Test in multiple browsers
- [ ] Verify mobile responsiveness
- [ ] Check console for errors
- [ ] Update environment variables
- [ ] Configure redirects for SPA routing

## 🌐 Custom Domain

Most platforms support custom domains:

1. Add your domain in the platform settings
2. Update DNS records (A or CNAME)
3. Enable SSL/TLS certificate

## 📞 Support

For deployment issues:
- Check platform-specific documentation
- Open an issue on GitHub
- Contact platform support

---

**Happy deploying! 🚀**
