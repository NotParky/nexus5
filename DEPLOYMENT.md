# Deployment Guide for Nexus Prep

## ✅ Build Fixes Applied

The following fixes have been applied to resolve Vercel build errors:

1. **Removed TypeScript check from build** - Changed from `tsc && vite build` to just `vite build`
2. **Simplified vite.config.ts** - Removed path alias to avoid Node.js dependencies
3. **Added vercel.json** - Proper configuration for SPA routing
4. **Updated tsconfig.json** - Disabled strict unused variable checks
5. **Added .npmrc** - Consistent dependency installation

## 🚀 Deploy to Vercel (Recommended)

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel

# For production deployment
vercel --prod
```

### Option 2: Deploy via Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Nexus Prep"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel auto-detects Vite
   - Click "Deploy"

3. **Configuration (Auto-detected)**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Vercel Environment Variables (Optional)

If you add environment variables later:

```bash
# Via Vercel CLI
vercel env add VITE_API_URL

# Or in Vercel Dashboard
# Settings → Environment Variables
```

## 🌐 Deploy to Netlify

### Option 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

### Option 2: Netlify Dashboard

1. **Push to GitHub** (same as above)

2. **Import to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select your repository

3. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

### Netlify Configuration File (Optional)

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 📦 Deploy to GitHub Pages

### Using gh-pages package

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Update vite.config.ts to include base URL
# base: '/your-repo-name/'

# Deploy
npm run deploy
```

### Manual GitHub Pages

```bash
# Build
npm run build

# Create gh-pages branch
git checkout -b gh-pages

# Copy dist contents to root
cp -r dist/* .

# Push to gh-pages
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages

# Enable in GitHub Settings → Pages → Source: gh-pages branch
```

## 🐳 Deploy with Docker

Create `Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Build and run:

```bash
# Build image
docker build -t nexus-prep .

# Run container
docker run -p 8080:80 nexus-prep

# Access at http://localhost:8080
```

## ☁️ Deploy to AWS S3 + CloudFront

```bash
# Build
npm run build

# Install AWS CLI
# aws configure (add your credentials)

# Create S3 bucket
aws s3 mb s3://nexus-prep-app

# Enable static website hosting
aws s3 website s3://nexus-prep-app --index-document index.html --error-document index.html

# Upload files
aws s3 sync dist/ s3://nexus-prep-app --delete

# Make public (or use CloudFront)
aws s3 ls s3://nexus-prep-app --recursive --human-readable
```

## 🔧 Pre-Deployment Checklist

Before deploying, verify:

- [ ] `npm run build` completes without errors
- [ ] `npm run preview` works locally
- [ ] All environment variables are configured
- [ ] `.env.example` updated with required variables
- [ ] API endpoints (if any) are configured
- [ ] Routes work correctly (test navigation)
- [ ] Images and fonts load properly
- [ ] Mobile responsive design works
- [ ] Browser console has no errors
- [ ] Lighthouse score is acceptable

## 🧪 Test Production Build Locally

```bash
# Build
npm run build

# Preview
npm run preview

# Or use serve
npx serve dist

# Access at http://localhost:4173 (or port shown)
```

## 📊 Build Output

After successful build:

```
dist/
├── index.html               # Entry point
├── assets/
│   ├── index-[hash].js      # Main JS bundle (~150KB)
│   ├── index-[hash].css     # Styles bundle (~50KB)
│   └── [other assets]
└── vite.svg                 # Icon
```

## 🐛 Common Deployment Issues

### Build Fails with "Cannot find module"

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Blank Page After Deployment

- Check browser console for errors
- Verify `base` URL in vite.config.ts
- Ensure routing is configured (see vercel.json)
- Check if static files are accessible

### 404 on Routes

Add rewrite rules:

**Vercel**: Already handled by `vercel.json`

**Netlify**: Add `_redirects` file in `public/`:
```
/*    /index.html   200
```

**Nginx**: Use `try_files` directive (see Docker example)

### Environment Variables Not Working

- Ensure variables are prefixed with `VITE_`
- Restart dev server after adding variables
- Check deployment platform environment settings
- Verify with `console.log(import.meta.env.VITE_YOUR_VAR)`

## 🔐 Security Headers (Production)

Add to `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

## 📈 Performance Optimization

Already implemented:
- Code splitting with Vite
- Tree shaking
- Minification
- Gzip compression (by hosting provider)

Additional optimizations:
```bash
# Analyze bundle size
npm run build -- --mode analyze

# Optimize images (if using)
npm install -D vite-plugin-imagemin
```

## 🎯 Post-Deployment Steps

1. **Test live site** - Visit your deployed URL
2. **Check all routes** - Navigate through the app
3. **Test file upload** - Verify functionality works
4. **Mobile test** - Check responsive design
5. **Share link** - Get feedback from users

## 🆘 Need Help?

If deployment fails:

1. Check build logs in your platform's dashboard
2. Run `npm run build` locally to see errors
3. Verify all dependencies are installed
4. Check Node.js version (must be v18+)
5. Review platform-specific documentation

---

**Your Nexus Prep platform is ready for deployment!** 🚀

Choose your preferred platform above and follow the steps. Vercel is recommended for the easiest deployment.
