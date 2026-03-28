# RM PRO-FILMS Website

A modern, professional photography and videography website built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern Header**: Large, dominating logo with navigation menu
- **About Section**: Company story and social media links
- **Pricing Grid**: Clear pricing for all services
- **Client Reviews**: Testimonial section where clients can submit reviews
- **WhatsApp Integration**: Direct booking via WhatsApp
- **Smooth Scrolling**: Seamless navigation with proper scroll offset

## Files

- `index.html` - Main HTML file with all content
- `styles.css` - Complete styling and responsive design
- `script.js` - JavaScript for interactivity and animations
- `vercel.json` - Vercel deployment configuration

## Deployment to Vercel

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in to your account (leshtechsolutions.crypto)
2. Click the "+" icon in the top right and select "New repository"
3. Name it: `rmpro-films-website`
4. Add description: "RM PRO-FILMS - Photography & Videography Website"
5. Choose "Public" (so Vercel can access it)
6. Click "Create repository"

### Step 2: Push Files to GitHub

In your terminal, run these commands:

```bash
# Navigate to your project directory
cd /home/ubuntu

# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: RM PRO-FILMS website"

# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/leshtechsolutions.crypto/rmpro-films-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Search for and select `rmpro-films-website`
5. Click "Import"
6. Vercel will auto-detect it's a static site
7. Click "Deploy"

### Step 4: Connect Custom Domain

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Click "Add Domain"
4. Enter: `rmpro-films.co.za`
5. Follow the DNS configuration instructions
6. Update your domain registrar's DNS settings to point to Vercel

## Contact

- **WhatsApp**: +27 62 454 9460
- **Facebook**: [RMprophotographics](https://www.facebook.com/RMprophotographics)
- **Instagram**: [@rm_pro_films](https://www.instagram.com/rm_pro_films)

## License

© 2019-2026 RM PRO-FILMS. All rights reserved.
