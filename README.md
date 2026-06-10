# CSC426 Login Authentication Application

A modern, responsive web-based login authentication application built with HTML5, CSS3, JavaScript, and Node.js (Netlify Functions).

## Features

✅ **Frontend Features:**
- Clean, responsive user interface
- Real-time input validation
- Password visibility toggle
- "Remember me" functionality with localStorage
- Success and error toast notifications
- Mobile-friendly design
- Accessible form elements

✅ **Backend Features:**
- Secure authentication via Netlify Functions
- Server-side password validation
- Error handling and logging
- CORS-enabled API endpoints
- Demo credentials included

✅ **Security:**
- Client-side and server-side validation
- Secure password handling
- HTTPS deployment ready
- Input sanitization

## Project Structure

```
assignment/
├── public/
│   └── index.html              # Main login page
├── netlify/
│   └── functions/
│       └── auth.js             # Authentication serverless function
├── package.json                # Project dependencies
├── netlify.toml               # Netlify configuration
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## Demo Credentials

For testing purposes, use these credentials:

| Username | Password   |
|----------|-----------|
| admin    | Pass@1234 |
| student  | Csc426!   |
| user     | User@123  |

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git
- Netlify CLI (for local development)

### Local Development

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/csc426-login-app.git
cd csc426-login-app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Install Netlify CLI globally (if not already installed):**
```bash
npm install -g netlify-cli
```

4. **Start local development server:**
```bash
netlify dev
```

This will start the development server at `http://localhost:8888`

5. **Open in browser:**
Navigate to `http://localhost:8888` and test the login form

## Features in Detail

### 1. Input Validation
- **Real-time validation:** As users type, fields are validated instantly
- **Username:** Minimum 3 characters required
- **Password:** Minimum 6 characters required
- **Visual feedback:** Fields show valid (green) or invalid (red) states
- **Error messages:** Clear, helpful error messages guide users

### 2. Password Toggle
- Click the eye icon (👁️ / 🙈) to show/hide password
- Icon changes to indicate current state

### 3. Remember Me
- Checkbox to remember username for future visits
- Uses browser localStorage (client-side only)
- Clears when checkbox is unchecked

### 4. Toast Notifications
- Success messages (green toast) for successful login
- Error messages (red toast) for failed attempts
- Auto-dismiss or manual close option

### 5. Responsive Design
- Works on desktop, tablet, and mobile devices
- Mobile-optimized at 460px and below
- Touch-friendly buttons and inputs

## API Documentation

### Authentication Endpoint

**Endpoint:** `POST /.netlify/functions/auth`

**Request Body:**
```json
{
  "username": "admin",
  "password": "Pass@1234"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Welcome back, admin!",
  "user": { "username": "admin" },
  "token": "demo_token_1234567890"
}
```

**Error Responses:**

*User Not Found (401):*
```json
{
  "success": false,
  "error": "user_not_found",
  "message": "No account found with that username"
}
```

*Invalid Credentials (401):*
```json
{
  "success": false,
  "error": "invalid_credentials",
  "message": "Incorrect password"
}
```

*Invalid Request (400):*
```json
{
  "success": false,
  "error": "invalid_request",
  "message": "Username and password are required"
}
```

## Deployment on Netlify

### Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial commit: CSC426 Login Application"
git push origin main
```

### Step 2: Connect to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click **"New site from Git"**
3. Choose **GitHub** as your provider
4. Authorize Netlify to access your repositories
5. Select the `csc426-login-app` repository
6. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `public`
   - **Functions directory:** `netlify/functions`
7. Click **"Deploy site"**

### Step 3: Environment Variables (if needed)

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add any environment variables (currently not needed for demo)

### Step 4: Access Your App

Your app will be available at a URL like:
`https://your-site-name.netlify.app`

## Customization

### Change Demo Credentials

Edit `netlify/functions/auth.js`:
```javascript
const validUsers = {
  'admin': 'Pass@1234',
  'student': 'Csc426!',
  'user': 'User@123'
  // Add your users here
};
```

### Customize Styling

Edit the `<style>` section in `public/index.html`:
- Modify CSS variables in `:root { ... }`
- Change colors, fonts, spacing, etc.

### Add Database Integration

Replace the demo credentials with a real database:
1. Choose a database (Firebase, MongoDB, PostgreSQL, etc.)
2. Update `netlify/functions/auth.js` to query your database
3. Implement proper password hashing (bcrypt)

## Security Considerations

⚠️ **Important Security Notes:**

1. **In Production:**
   - Never store plain-text passwords
   - Use bcrypt or similar for password hashing
   - Implement JWT tokens for session management
   - Use HTTPS (Netlify provides this automatically)
   - Implement rate limiting to prevent brute force attacks
   - Add CSRF protection for form submissions
   - Validate and sanitize all inputs

2. **Current Demo Setup:**
   - This is a demonstration with hardcoded credentials
   - Suitable only for testing and educational purposes
   - Not recommended for production without security enhancements

## Testing

### Manual Testing Steps

1. **Test Successful Login:**
   - Enter username: `admin`
   - Enter password: `Pass@1234`
   - Click "Sign in"
   - Verify success toast appears

2. **Test Invalid Username:**
   - Enter username: `invalid`
   - Enter password: `Pass@1234`
   - Click "Sign in"
   - Verify error toast and red border on username field

3. **Test Invalid Password:**
   - Enter username: `admin`
   - Enter password: `wrong`
   - Click "Sign in"
   - Verify error toast and red border on password field

4. **Test Validation:**
   - Leave fields empty and click "Sign in"
   - Verify error messages appear

5. **Test Reset Button:**
   - Fill in form and click "Clear form"
   - Verify all fields are cleared

6. **Test Password Toggle:**
   - Click the eye icon
   - Verify password becomes visible/hidden

7. **Test Remember Me:**
   - Check "Remember me", login, refresh page
   - Verify username is pre-filled

8. **Test Mobile Responsiveness:**
   - Resize browser window
   - Test on mobile device
   - Verify layout adapts properly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Issue: "Cannot find module 'netlify-cli'"
**Solution:** Install Netlify CLI globally
```bash
npm install -g netlify-cli
```

### Issue: Functions not working locally
**Solution:** Make sure you're using `netlify dev` instead of a local server

### Issue: CORS errors
**Solution:** Netlify functions automatically handle CORS. Make sure your API URL is correct in `index.html`

### Issue: Changes not reflecting
**Solution:** Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete on Mac)

## File Descriptions

| File | Description |
|------|-------------|
| `public/index.html` | Main frontend - HTML, CSS, and JavaScript for login form |
| `netlify/functions/auth.js` | Serverless function for authentication |
| `package.json` | Project metadata and dependencies |
| `netlify.toml` | Netlify build and deployment configuration |
| `.gitignore` | Files to exclude from git version control |
| `README.md` | This documentation file |

## Future Enhancements

- Add email verification
- Implement password reset functionality
- Add two-factor authentication (2FA)
- Integrate with real database (MongoDB, PostgreSQL)
- Add user registration/signup page
- Implement JWT token-based sessions
- Add password strength meter
- Implement login attempt rate limiting
- Add email notifications
- Create admin dashboard
- Add logout functionality

## Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Functions Guide](https://docs.netlify.com/functions/overview/)
- [MDN Web Docs - Forms](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form)
- [Web Security Best Practices](https://owasp.org/)

## License

MIT License - Feel free to use this project for educational purposes.

## Author

**Your Name** - CSC426 Assignment

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review Netlify documentation
3. Check browser console for errors (F12)
4. Open an issue on GitHub

---

**Last Updated:** 2026
**Version:** 1.0.0
