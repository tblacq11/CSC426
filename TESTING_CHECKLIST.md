# Testing Document

## Functional Testing Checklist

Use this document to verify all features work correctly before submission.

---

## 1. FRONTEND VALIDATION TESTS

### Test 1.1: Empty Form Submission
- [ ] Open the application
- [ ] Click "Sign in" without entering anything
- [ ] **Expected:** Error messages appear below both fields

### Test 1.2: Username Validation
- [ ] Enter username: `ab` (2 characters)
- [ ] Click elsewhere or press Tab
- [ ] **Expected:** 
  - Red border around username field
  - Error message: "Username must be at least 3 characters."

### Test 1.3: Password Validation
- [ ] Enter password: `12345` (5 characters)
- [ ] Click elsewhere or press Tab
- [ ] **Expected:**
  - Red border around password field
  - Error message: "Password must be at least 6 characters."

### Test 1.4: Valid Inputs Show Green
- [ ] Enter username: `admin` (3+ characters)
- [ ] Click elsewhere
- [ ] **Expected:**
  - Green border around username field
  - No error message

### Test 1.5: Real-time Validation
- [ ] Type slowly in username field
- [ ] Watch for validation updates as you type
- [ ] **Expected:** Fields show validation state in real-time

---

## 2. LOGIN FUNCTIONALITY TESTS

### Test 2.1: Successful Login
- [ ] Username: `admin`
- [ ] Password: `Pass@1234`
- [ ] Click "Sign in"
- [ ] **Expected:**
  - Button text changes to "Signing in…"
  - After ~0.6 seconds, button returns to "Sign in"
  - Green toast appears: "✅ Welcome back, admin! You are now logged in."
  - Password field is cleared

### Test 2.2: Successful Login - Student Account
- [ ] Username: `student`
- [ ] Password: `Csc426!`
- [ ] Click "Sign in"
- [ ] **Expected:** Success message with "student" name

### Test 2.3: Successful Login - User Account
- [ ] Username: `user`
- [ ] Password: `User@123`
- [ ] Click "Sign in"
- [ ] **Expected:** Success message with "user" name

### Test 2.4: Invalid Username
- [ ] Username: `invaliduser`
- [ ] Password: `Pass@1234` (correct password)
- [ ] Click "Sign in"
- [ ] **Expected:**
  - Red border on username field
  - Error message: "No account found with that username."
  - Red toast: "❌ Login failed. Username not recognised."

### Test 2.5: Invalid Password
- [ ] Username: `admin`
- [ ] Password: `wrongpassword`
- [ ] Click "Sign in"
- [ ] **Expected:**
  - Red border on password field
  - Error message: "Incorrect password. Please try again."
  - Red toast: "❌ Login failed. Check your password and try again."

### Test 2.6: Case Sensitivity
- [ ] Username: `ADMIN` (uppercase)
- [ ] Password: `Pass@1234`
- [ ] Click "Sign in"
- [ ] **Expected:** Should fail (username is case-sensitive)

---

## 3. UI ELEMENT TESTS

### Test 3.1: Password Toggle - Show
- [ ] Enter password: `Pass@1234`
- [ ] Password field shows dots/asterisks
- [ ] Click eye icon (should show 🙈)
- [ ] **Expected:** Password becomes visible as text, eye icon changes to 👁️

### Test 3.2: Password Toggle - Hide
- [ ] With password visible from Test 3.1
- [ ] Click eye icon again (should show 👁️)
- [ ] **Expected:** Password hidden as dots/asterisks, eye icon changes to 🙈

### Test 3.3: Clear Form Button
- [ ] Username: `admin`
- [ ] Password: `Pass@1234`
- [ ] Check "Remember me"
- [ ] Click "Clear form"
- [ ] **Expected:**
  - All fields cleared (empty)
  - Checkbox unchecked
  - No error messages
  - Focus moves to username field

### Test 3.4: Remember Me - Save
- [ ] Username: `admin`
- [ ] Password: `Pass@1234`
- [ ] Check "Remember me"
- [ ] Login successfully
- [ ] **Expected:**
  - Successful login toast appears
  - Username is stored

### Test 3.5: Remember Me - Load
- [ ] After Test 3.4, refresh the page
- [ ] **Expected:**
  - Username field contains `admin`
  - "Remember me" checkbox is checked
  - Password field is empty (not saved for security)

### Test 3.6: Remember Me - Clear
- [ ] After previous test, uncheck "Remember me"
- [ ] Click "Clear form"
- [ ] Refresh page
- [ ] **Expected:** Username field is empty

### Test 3.7: Enter Key Submission
- [ ] Username: `admin`
- [ ] Password: `Pass@1234`
- [ ] In any input field, press Enter
- [ ] **Expected:** Form submits (same as clicking Sign in)

### Test 3.8: Toast Auto-dismiss
- [ ] Trigger a successful login
- [ ] Green success toast appears
- [ ] Wait 5-10 seconds
- [ ] **Expected:** Toast remains visible (user should manually understand the message)

---

## 4. FORM STATE TESTS

### Test 4.1: Multiple Attempts
- [ ] First attempt: invalid credentials
- [ ] Error message appears
- [ ] Second attempt: correct credentials
- [ ] **Expected:** Previous error is cleared, new result shows

### Test 4.2: Form Persistence During Request
- [ ] Enter username: `admin`
- [ ] Click "Sign in"
- [ ] Try clicking button again before request completes
- [ ] **Expected:** Button is disabled during request (no duplicate submissions)

### Test 4.3: Error Persistence
- [ ] Enter invalid password
- [ ] Submit
- [ ] Error appears
- [ ] Change password to correct one
- [ ] **Expected:** Error message disappears as you type (real-time validation)

---

## 5. RESPONSIVE DESIGN TESTS

### Test 5.1: Desktop View (1920x1080)
- [ ] Open browser at full width
- [ ] **Expected:**
  - Card is centered
  - Readable without zoom
  - All buttons easily clickable

### Test 5.2: Tablet View (768x1024)
- [ ] Press F12 to open DevTools
- [ ] Click device toolbar icon
- [ ] Choose iPad or similar tablet
- [ ] **Expected:**
  - Layout adapts
  - Form still usable
  - No horizontal scrolling

### Test 5.3: Mobile View (375x667)
- [ ] Press F12 → Device toolbar → iPhone X
- [ ] **Expected:**
  - Form takes full width (with padding)
  - All fields readable
  - Buttons have good touch targets
  - No horizontal scrolling
  - Padding reduced (28px instead of 40px)

### Test 5.4: Very Small Mobile (320x568)
- [ ] Press F12 → Device toolbar → iPhone SE
- [ ] **Expected:**
  - Still fully functional
  - Text may wrap but remains readable
  - All interactive elements accessible

---

## 6. BROWSER COMPATIBILITY TESTS

Test in each browser if possible:

### Test 6.1: Chrome
- [ ] Visit application
- [ ] Test login
- [ ] **Expected:** All features work

### Test 6.2: Firefox
- [ ] Visit application
- [ ] Test login
- [ ] **Expected:** All features work

### Test 6.3: Safari
- [ ] Visit application
- [ ] Test login
- [ ] **Expected:** All features work

### Test 6.4: Edge
- [ ] Visit application
- [ ] Test login
- [ ] **Expected:** All features work

---

## 7. API ENDPOINT TESTS

### Test 7.1: Successful Request
Open browser console (F12 → Console) and paste:

```javascript
fetch('/.netlify/functions/auth', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'Pass@1234' })
})
.then(r => r.json())
.then(d => console.log(d))
```

- [ ] Press Enter
- [ ] **Expected Output:**
```json
{
  "success": true,
  "message": "Welcome back, admin!",
  "user": { "username": "admin" },
  "token": "demo_token_..."
}
```

### Test 7.2: User Not Found
```javascript
fetch('/.netlify/functions/auth', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'invalid', password: 'Pass@1234' })
})
.then(r => r.json())
.then(d => console.log(d))
```

- [ ] **Expected Output:**
```json
{
  "success": false,
  "error": "user_not_found",
  "message": "No account found with that username"
}
```

### Test 7.3: Invalid Password
```javascript
fetch('/.netlify/functions/auth', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'wrongpass' })
})
.then(r => r.json())
.then(d => console.log(d))
```

- [ ] **Expected Output:**
```json
{
  "success": false,
  "error": "invalid_credentials",
  "message": "Incorrect password"
}
```

### Test 7.4: Missing Fields
```javascript
fetch('/.netlify/functions/auth', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin' })
})
.then(r => r.json())
.then(d => console.log(d))
```

- [ ] **Expected Output:**
```json
{
  "success": false,
  "error": "invalid_request",
  "message": "Username and password are required"
}
```

---

## 8. SECURITY TESTS

### Test 8.1: No Console Errors
- [ ] Open browser console (F12)
- [ ] Perform a login
- [ ] **Expected:** No red error messages

### Test 8.2: No Sensitive Data in LocalStorage
- [ ] Open DevTools → Application → Local Storage
- [ ] **Expected:** 
  - Only `remembered_username` stored (if Remember Me was used)
  - No password stored

### Test 8.3: No Sensitive Data in URL
- [ ] Perform login
- [ ] Check URL bar
- [ ] **Expected:** No credentials visible in URL

### Test 8.4: Password Not in Response
- [ ] Monitor Network tab during login
- [ ] Login with `admin` / `Pass@1234`
- [ ] **Expected:** 
  - Response JSON never contains password
  - Only success/error info sent back

---

## 9. ACCESSIBILITY TESTS

### Test 9.1: Keyboard Navigation
- [ ] Focus on form (click or Tab)
- [ ] Tab through all fields
- [ ] **Expected:** 
  - Visible focus indicators
  - Tab order is logical: username → password → remember → login → reset

### Test 9.2: Form Labels
- [ ] Right-click on username input
- [ ] **Expected:** Label "Username" associated with input

### Test 9.3: Focus States
- [ ] Tab to each input
- [ ] **Expected:** Clear blue focus outline appears

### Test 9.4: Color Not Only Indicator
- [ ] Look at validation states
- [ ] **Expected:** Not just color (red/green) but also text messages

---

## 10. PERFORMANCE TESTS

### Test 10.1: Page Load Time
- [ ] Open DevTools → Performance
- [ ] Reload page
- [ ] **Expected:** Page loads in under 2 seconds

### Test 10.2: API Response Time
- [ ] Perform login
- [ ] Check Network tab
- [ ] **Expected:** Function request completes in under 500ms

### Test 10.3: No Memory Leaks
- [ ] Login 10 times
- [ ] Check Chrome DevTools → Memory
- [ ] **Expected:** No continuous memory growth

---

## 11. EDGE CASE TESTS

### Test 11.1: Very Long Username
- [ ] Username: `aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` (30+ chars)
- [ ] Password: `Pass@1234`
- [ ] Submit
- [ ] **Expected:** Should fail with user_not_found

### Test 11.2: Special Characters
- [ ] Username: `admin<script>`
- [ ] Password: `Pass@1234`
- [ ] Submit
- [ ] **Expected:** Should fail (treated as literal username)

### Test 11.3: Spaces in Input
- [ ] Username: ` admin ` (with spaces)
- [ ] Password: `Pass@1234`
- [ ] Submit
- [ ] **Expected:** Spaces trimmed, should succeed

### Test 11.4: Rapid Clicks
- [ ] Click Sign in button 5 times rapidly
- [ ] **Expected:** Only one request sent (button disabled)

### Test 11.5: Offline Test
- [ ] Open DevTools → Network → Offline
- [ ] Try to login
- [ ] **Expected:** Error message about network

---

## TEST SUMMARY CHECKLIST

Mark completed test categories:

- [ ] 1. Frontend Validation (5/5)
- [ ] 2. Login Functionality (6/6)
- [ ] 3. UI Elements (8/8)
- [ ] 4. Form State (3/3)
- [ ] 5. Responsive Design (4/4)
- [ ] 6. Browser Compatibility (4/4)
- [ ] 7. API Endpoint (4/4)
- [ ] 8. Security (4/4)
- [ ] 9. Accessibility (4/4)
- [ ] 10. Performance (3/3)
- [ ] 11. Edge Cases (5/5)

**Total Tests: 53**

---

## Known Demo Credentials

| Username | Password   |
|----------|-----------|
| admin    | Pass@1234 |
| student  | Csc426!   |
| user     | User@123  |

---

## Bug Report Template

If you find an issue:

**Bug Title:** [Brief description]

**Steps to Reproduce:**
1. ...
2. ...
3. ...

**Expected Result:** [What should happen]

**Actual Result:** [What happens instead]

**Browser/Device:** [Chrome 120, iPhone 12, etc.]

**Screenshots:** [If applicable]

---

**Date Tested:** [Your Date]
**Tester:** [Your Name]
**Status:** [PASS/FAIL]

---

Good luck with your testing! 🧪
