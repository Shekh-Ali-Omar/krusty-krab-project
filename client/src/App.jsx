import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Employees from './pages/Employees';
import Customers from './pages/Customers';
import MenuItems from './pages/MenuItems';
import Login from './pages/Login';
import Register from './pages/Register';
import { getToken } from './utils/auth';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    setIsAuthenticated(!!token);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '2rem',
        color: 'var(--krusty-yellow)'
      }}>
        Loading... 🦀
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/register" element={<Register setIsAuthenticated={setIsAuthenticated} />} />
          <Route 
            path="/employees" 
            element={isAuthenticated ? <Employees /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/customers" 
            element={isAuthenticated ? <Customers /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/menu" 
            element={<MenuItems isAuthenticated={isAuthenticated} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

