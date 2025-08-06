import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleClick = () => {
    if (isAuthenticated) {
      navigate('/dashboard'); // Replace with your builder route
    } else {
      navigate('/login');
    }
  };

  return (
    <section className="text-center py-20 bg-blue-50">
      <h2 className="text-4xl font-bold mb-4">Build Your Resume</h2>
      <p className="text-lg mb-6 text-gray-700">
        Create a job-ready resume in minutes with our easy builder.
      </p>
      <button
        onClick={handleClick}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        Create Resume
      </button>
    </section>
  );
};

export default HeroSection;
