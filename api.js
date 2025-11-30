import axios from "axios";

//const API_URL = "http://192.168.1.26:8000";
const API_URL = "http://192.168.77.87:8000";
export const registerUser = async (name, email, password, phonenumber, birthdate, profile_image) => {
  console.log('=== API Call ===');
  console.log('URL:', `${API_URL}/auth/register`);
  console.log('Data:', { name, email, phonenumber, birthdate, profile_image: profile_image ? 'provided' : 'null' });
  
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        name, 
        email, 
        password,
        phonenumber,
        birthdate,
        profile_image
      }),
    });
    
    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Response data:', data);
    
    if (!response.ok) {
      throw new Error(data.detail || 'Registration failed');
    }
    
    return data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

//login function 
export const loginUser = async (username, password) => {
  try {
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);
    formData.append('grant_type', 'password'); // Add this!


    const response = await fetch(`${API_URL}/auth/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(), 
    });
    
      console.log('Response received');
    console.log('Status:', response.status);
    console.log('Status text:', response.statusText);
    console.log('OK:', response.ok);
    
    // Try to get response text first
    const responseText = await response.text();
    console.log('Raw response:', responseText);
    
    let data;
    try {
      data = JSON.parse(responseText);
      console.log('Parsed data:', data);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      throw new Error(`Server returned invalid JSON: ${responseText}`);
    }
    
    if (!response.ok) {
      const errorMsg = data.detail || data.message || 'Login failed';
      console.error('Login failed:', errorMsg);
      throw new Error(errorMsg);
    }
    
    console.log('Login successful!');
    return data;
    
  } catch (error) {
    console.error('=== Fetch Error ===');
    console.error('Name:', error.name);
    console.error('Message:', error.message);
    
    if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error('Network error. Please check your connection.');
    }
  }
};
//OAuth function
export const oauthLogin = async (name, email, provider, providerId, profileImage = null) => {
  console.log('=== OAuth Login API Call ===');
  console.log('Provider:', provider);
  console.log('Email:', email);
  
  try {
    const response = await fetch(`${API_URL}/auth/oauth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        oauth_provider: provider,
        oauth_id: providerId,
        profile_image: profileImage
      }),
    });
    
    const responseText = await response.text();
    console.log('Raw response:', responseText);
    
    const data = JSON.parse(responseText);
    console.log('Parsed data:', data);
    
    if (!response.ok) {
      throw new Error(data.detail || 'OAuth login failed');
    }
    
    return data;
  } catch (error) {
    console.error('OAuth login error:', error);
    throw error;
  }
};

