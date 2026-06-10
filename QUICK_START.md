# Quick Start Guide

## Get Started in 5 Minutes

### 1. Initialize Git Repository

```bash
cd c:\Users\hp\Desktop\assignment
git init
git add .
git commit -m "Initial commit: CSC426 Login Application"
```

### 2. Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `csc426-login-app`
3. Copy the commands shown and run them:

```bash
git remote add origin https://github.com/yourusername/csc426-login-app.git
git branch -M main
git push -u origin main
```

### 3. Test Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit: `http://localhost:8888`

Test with credentials:
- Username: `admin`
- Password: `Pass@1234`

### 4. Deploy to Netlify

**Option A: Connect GitHub (Recommended)**
1. Go to [Netlify](https://app.netlify.com)
2. Click "New site from Git"
3. Choose GitHub and select your repository
4. Netlify automatically detects `netlify.toml` configuration
5. Click "Deploy"

**Option B: Netlify CLI**
```bash
# Connect your Netlify account
netlify login

# Deploy
netlify deploy --prod --publish=public --functions=netlify/functions
```

### 5. Get Your Live URL

After deployment completes, you'll get a URL like:
`https://your-site-name.netlify.app`

---

## File Checklist

Make sure you have these files before deploying:

- [x] `public/index.html` - Frontend
- [x] `netlify/functions/auth.js` - Backend
- [x] `package.json` - Dependencies
- [x] `netlify.toml` - Configuration
- [x] `.gitignore` - Git rules
- [x] `README.md` - Documentation
- [x] `.env.example` - Environment template

## Submission Checklist

- [ ] GitHub repository created and code pushed
- [ ] README.md completed with full documentation
- [ ] README.md includes features list
- [ ] README.md includes API documentation
- [ ] README.md includes installation instructions
- [ ] README.md includes deployment instructions
- [ ] README.md includes testing instructions
- [ ] README.md includes security considerations
- [ ] Application deployed to Netlify
- [ ] Live demo link works
- [ ] Form validation works
- [ ] Login with demo credentials works
- [ ] Error messages display correctly
- [ ] Responsive design works on mobile
- [ ] GitHub repository link ready for submission
- [ ] Netlify deployment link ready for submission

## What to Submit

1. **GitHub Repository Link:**
   `https://github.com/yourusername/csc426-login-app`

2. **Deployed Application Link:**
   `https://your-site-name.netlify.app`

3. Include both links in your assignment submission document.

## Support

If you encounter any issues:
1. Check the README.md Troubleshooting section
2. Check browser console for errors (F12 → Console tab)
3. Review Netlify deployment logs
4. Ensure all files are committed to Git

---

Good luck with your submission! 🚀
