// Netlify Function: Authentication Handler
// This function handles login requests and validates credentials

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed', success: false }),
      headers: { 'Content-Type': 'application/json' }
    };
  }

  // Parse the request body
  let body;
  try {
    body = JSON.parse(event.body);
  } catch (error) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'invalid_request', message: 'Invalid JSON', success: false }),
      headers: { 'Content-Type': 'application/json' }
    };
  }

  const { username, password } = body;

  // Validate inputs
  if (!username || !password) {
    return {
      statusCode: 400,
      body: JSON.stringify({ 
        error: 'invalid_request', 
        message: 'Username and password are required',
        success: false 
      }),
      headers: { 'Content-Type': 'application/json' }
    };
  }

  // Demo credentials and user data (in production, use a database)
  const validUsers = {
    'admin': {
      password: 'Pass@1234',
      name: 'Admin User',
      email: 'admin@example.com'
    },
    'student': {
      password: 'Csc426!',
      name: 'Student User',
      email: 'student@example.com'
    },
    'user': {
      password: 'User@123',
      name: 'Regular User',
      email: 'user@example.com'
    }
  };

  // Check if user exists
  if (!validUsers[username]) {
    return {
      statusCode: 401,
      body: JSON.stringify({ 
        error: 'user_not_found', 
        message: 'No account found with that username',
        success: false 
      }),
      headers: { 'Content-Type': 'application/json' }
    };
  }

  // Check password
  if (validUsers[username].password !== password) {
    return {
      statusCode: 401,
      body: JSON.stringify({ 
        error: 'invalid_credentials', 
        message: 'Incorrect password',
        success: false 
      }),
      headers: { 'Content-Type': 'application/json' }
    };
  }

  // Login successful - return complete user data
  const userData = validUsers[username];
  return {
    statusCode: 200,
    body: JSON.stringify({ 
      success: true,
      message: `Welcome back, ${username}!`,
      user: {
        username: username,
        name: userData.name,
        email: userData.email,
        loginTime: new Date().toISOString()
      }
    }),
    headers: { 'Content-Type': 'application/json' }
  };
};
