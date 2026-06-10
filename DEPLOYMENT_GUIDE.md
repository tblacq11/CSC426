# Complete Deployment Guide

## Part 1: GitHub Setup

### Step 1: Initialize Git Repository

Open PowerShell in your assignment folder:

```powershell
cd c:\Users\hp\Desktop\assignment
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
git add .
git commit -m "Initial commit: CSC426 Login Application"
```

### Step 2: Create GitHub Repository

1. Visit [GitHub New Repository](https://github.com/new)
2. Fill in:
   - **Repository name:** `csc426-login-app`
   - **Description:** CSC426 Web-based Login Authentication Application
   - **Public** or **Private** (your choice)
   - **Do NOT** initialize with README (you already have one)
3. Click **Create repository**

### Step 3: Add Remote and Push

GitHub will show you commands. Copy and run these in PowerShell:

```powershell
git remote add origin https://github.com/yourusername/csc426-login-app.git
git branch -M main
git push -u origin main
```

Replace `yourusername` with your actual GitHub username.

### Step 4: Verify on GitHub

1. Go to `https://github.com/yourusername/csc426-login-app`
2. Confirm all files are visible:
   - `public/index.html`
   - `netlify/functions/auth.js`
   - `package.json`
   - `netlify.toml`
   - `README.md`
   - `.gitignore`

---

## Part 2: Netlify Deployment

### Option A: Deploy from GitHub (RECOMMENDED)

**This is the easiest method!**

1. Visit [Netlify](https://app.netlify.com)
2. Click **Sign up** (if needed) and choose **Sign up with GitHub**
3. Authorize Netlify to access GitHub
4. Click **New site from Git**
5. Choose **GitHub** as provider
6. Find and select `csc426-login-app` repository
7. **Build settings should auto-fill:**
   - Build command: `npm run build`
   - Publish directory: `public`
   - Functions directory: `netlify/functions`
8. Click **Deploy site**
9. Wait for build to complete (usually 1-2 minutes)

**Your live URL:**
After deployment, you'll see a URL like `https://[random-name].netlify.app`

### Option B: Deploy with Netlify CLI

If you prefer command-line:

```powershell
# Install Netlify CLI globally (one time)
npm install -g netlify-cli

# In your project directory
cd c:\Users\hp\Desktop\assignment

# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod --publish=public --functions=netlify/functions
```

### Option C: Manual Drag & Drop

1. Visit [Netlify Drop](https://app.netlify.com/drop)
2. Drag the `public` folder
3. Your site goes live immediately

---

## Part 3: Testing Your Deployment

### Test the Live Application

1. Visit your Netlify URL (e.g., `https://your-site.netlify.app`)
2. Test all features:

**Test 1: Successful Login**
- Username: `admin`
- Password: `Pass@1234`
- Expected: Green success toast

**Test 2: Invalid Username**
- Username: `invalid_user`
- Password: `Pass@1234`
- Expected: Red error toast, red border on username

**Test 3: Invalid Password**
- Username: `admin`
- Password: `wrongpass`
- Expected: Red error toast, red border on password

**Test 4: Empty Fields**
- Click Sign in without entering anything
- Expected: Error messages below fields

**Test 5: Validation**
- Username: `ab` (too short)
- Expected: Error message "Username must be at least 3 characters"

**Test 6: Remember Me**
- Enter username and check "Remember me"
- Login successfully
- Refresh page
- Expected: Username field is pre-filled

**Test 7: Password Toggle**
- Click eye icon
- Expected: Password becomes visible

**Test 8: Clear Form**
- Fill the form
- Click "Clear form"
- Expected: All fields cleared

**Test 9: Mobile Responsiveness**
- Press F12 in browser
- Click device toolbar icon
- Choose mobile phone
- Expected: Layout adapts nicely

**Test 10: Keyboard Navigation**
- Tab through fields
- Press Enter instead of clicking Sign in
- Expected: Form submits

### Check API Endpoint

Open browser console (F12) and run:

```javascript
fetch('/.netlify/functions/auth', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'Pass@1234' })
})
.then(r => r.json())
.then(d => console.log(d))
```

Expected output: `{ success: true, message: "Welcome back, admin!", ... }`

---

## Part 4: Troubleshooting

### Issue: Build Failed on Netlify

**Check:** Netlify build logs
1. Go to your Netlify dashboard
2. Click your site
3. Go to **Deploys**
4. Click the failed build
5. Scroll down to see error messages

**Common fixes:**
- Ensure `netlify.toml` exists in root
- Check `package.json` exists
- Verify file paths in `netlify.toml`

### Issue: Functions Not Working

```
// Test endpoint
GET /.netlify/functions/auth
POST /.netlify/functions/auth
```

**Check:**
1. Functions file exists at `netlify/functions/auth.js`
2. No syntax errors in the function
3. Netlify rebuild (deploy again)

### Issue: CORS Errors

**Solution:** Already configured in `netlify.toml`

If still seeing CORS errors:
1. Hard refresh (Ctrl+Shift+R)
2. Clear site data (Settings → Applications)
3. Redeploy

### Issue: Changes Not Showing

1. **Hard refresh:** Ctrl+Shift+R (or Cmd+Shift+R on Mac)
2. **Clear cache:** Netlify dashboard → Site settings → Clear cache and redeploy
3. **Check deployment:** Netlify dashboard → Deploys (verify new version deployed)

---

## Part 5: Custom Domain (Optional)

To use your own domain:

1. Purchase a domain from [Namecheap](https://www.namecheap.com), [GoDaddy](https://www.godaddy.com), etc.
2. In Netlify: **Site settings** → **Domain management** → **Add domain**
3. Follow Netlify's instructions to update DNS records
4. SSL certificate automatically issued

---

## Part 6: Environment Variables (Optional)

If you add sensitive data later:

1. Netlify dashboard → **Site settings** → **Build & deploy** → **Environment**
2. Add environment variables
3. Reference in code: `process.env.VARIABLE_NAME`

---

## Part 7: Monitoring & Logs

### View Netlify Logs

1. Dashboard → Your site → **Deploys**
2. Click a deployment to see build logs
3. Monitor for errors

### View Function Logs

1. Dashboard → Your site → **Functions**
2. Click `auth` function
3. View logs and errors

---

## Important Links for Submission

**Save these for your assignment submission:**

```
GitHub Repository: https://github.com/yourusername/csc426-login-app
Live Application: https://your-site-name.netlify.app
```

---

## Final Checklist

Before submitting your assignment:

- [ ] GitHub repository created
- [ ] All files committed and pushed to GitHub
- [ ] Application deployed to Netlify
- [ ] Live URL is working
- [ ] Login form displays correctly
- [ ] Demo credentials work (admin / Pass@1234)
- [ ] Validation works (empty fields, short inputs)
- [ ] Success/error messages display
- [ ] Responsive on mobile (use DevTools)
- [ ] Password toggle works
- [ ] Remember me works
- [ ] Clear form works
- [ ] README.md is comprehensive
- [ ] QUICK_START.md is included
- [ ] .gitignore is set up
- [ ] netlify.toml is configured
- [ ] Backend function works

---

## Need Help?

1. **Netlify Support:** https://support.netlify.com
2. **GitHub Help:** https://docs.github.com
3. **Browser DevTools:** Press F12 to debug
4. **Check README.md:** Full documentation included

---

**Good luck! You've got this! 🚀**
