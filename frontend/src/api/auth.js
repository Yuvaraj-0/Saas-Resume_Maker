import Cookies from 'js-cookie';
import axios from 'axios';

export async function loginUser({ username, password }) {
  try {
    const response = await axios.post('http://localhost:3002/api/login', {
      username,
      password,
    });

    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || 'Login failed';
    throw new Error(message);
  }
}

// src/api/auth.js

export async function registerUser({ username, email, password }) {
    try {
      const response = await axios.post('http://localhost:3002/api/register', {
        username,
        email,
        password
      });
      return response.data; // no need for explicit .json() parsing
    } catch (error) {
      // Axios error response is under error.response.data
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
}
  