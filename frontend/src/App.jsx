import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard  from './pages/Dashboard';
import Register from './pages/Register'
import Login from './pages/Login';
import Navbar from './components/Navbar';
import HeroSection from './pages/HeroSection';
import PrivateRoute from './routes/PrivateRoute';
import AuthProvider from './context/AuthProvider';
import Temp1 from './pages/Temp1';
import Temp2 from './pages/Temp2';

const App = () => {
  return (
    <BrowserRouter>
    <AuthProvider>
      <Navbar />
     
   
    <Routes>
    
    
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<HeroSection />} />
      <Route
  path="/dashboard"
  element={
    <PrivateRoute>
      <Dashboard />
    </PrivateRoute>
  }
/>
      <Route path="/temp1" element={<Temp1 />} />
      <Route path="/temp2" element={<Temp2 />} />

    </Routes>
    </AuthProvider>
  </BrowserRouter>
  )
}

export default App