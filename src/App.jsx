import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Registration from './pages/Registration/Registration';
import CategorySelection from './pages/CategorySelection/CategorySelection';
import Dashboard from './pages/Dashboard/Dashboard';
import Movies from './pages/Movies/Movies';
import './App.css';

function App() {
  const [isRegistered, setIsRegistered] = React.useState(!!localStorage.getItem('userData'));
  const [hasCategories, setHasCategories] = React.useState(!!localStorage.getItem('selectedCategories'));



  const refreshAuth = () => {
    setIsRegistered(!!localStorage.getItem('userData'));
    setHasCategories(!!localStorage.getItem('selectedCategories'));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={isRegistered ? <Navigate to="/categories" /> : <Navigate to="/register" />} />
        <Route path="/register" element={<Registration onRegister={refreshAuth} />} />
        <Route path="/categories" element={isRegistered ? <CategorySelection onSelection={refreshAuth} /> : <Navigate to="/register" />} />
        <Route path="/dashboard" element={hasCategories ? <Dashboard /> : <Navigate to="/categories" />} />
        <Route path="/movies" element={hasCategories ? <Movies /> : <Navigate to="/dashboard" />} />
        {/* Fallback to root */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
