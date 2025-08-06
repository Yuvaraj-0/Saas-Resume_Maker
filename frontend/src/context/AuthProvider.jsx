import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import AuthContext from './AuthContext';

const AuthProvider = ({ children } = {}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = Cookies.get('token');
    if (token) setIsAuthenticated(true);
    setLoading(false); 
  }, []);

  const login = (token) => {
    Cookies.set('token', token, { expires: 7, sameSite: 'strict' });  // Save in cookies
    setIsAuthenticated(true);
  };
  

  const logout = () => {
    setIsAuthenticated(false);
    Cookies.remove('token');
    localStorage.removeItem('isAuth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout , loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
