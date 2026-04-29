import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Registration from './pages/Registration/Registration';
import CategorySelection from './pages/CategorySelection/CategorySelection';
import Dashboard from './pages/Dashboard/Dashboard';
import Movies from './pages/Movies/Movies';
import './App.css';

function App() {
  const isRegistered = localStorage.getItem('userData');
  const hasCategories = localStorage.getItem('selectedCategories');

  return (
    <Router>
      <Routes>
        <Route path="/" element={isRegistered ? <Navigate to="/categories" /> : <Registration />} />
        <Route path="/categories" element={isRegistered ? <CategorySelection /> : <Navigate to="/" />} />
        <Route path="/dashboard" element={hasCategories ? <Dashboard /> : <Navigate to="/categories" />} />
        <Route path="/movies" element={hasCategories ? <Movies /> : <Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
