import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

const Navbar = () => {
  const [token, setToken] = useState(null);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const jwtToken = Cookies.get('token');
    setToken(jwtToken || null);
  }, []);

  const handleLogout = () => {
    Cookies.remove('token');
    setToken(null);
    navigate('/'); // Redirect to home page after logout
  };

  const handleLoginRedirect = () => {
    navigate('/login'); // Redirect to login page
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-xl font-bold text-blue-600">ResumeBuilder</h1>
      <div className="space-x-4">
        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="px-4 py-1 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={handleLoginRedirect}
            className="px-4 py-1 bg-green-500 text-white rounded"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
