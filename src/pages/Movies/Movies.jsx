import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Movies.css';

const Movies = () => {
  const selectedCategories = JSON.parse(localStorage.getItem('selectedCategories')) || [];
  const navigate = useNavigate();
  
  // Mock data for movies
  const movieData = {
    action: [
      { id: 1, title: "Action 1", img: "https://image.tmdb.org/t/p/w500/8Gxv8Z7ocQdtYpujD9rvSAOfeYm.jpg" },
      { id: 2, title: "Action 2", img: "https://image.tmdb.org/t/p/w500/7WsyChvnavSfyS0slL7S0ZqLdbI.jpg" },
      { id: 3, title: "Action 3", img: "https://image.tmdb.org/t/p/w500/uS9mY7k9xS6v99Ar7j7iV9p9T6X.jpg" },
      { id: 4, title: "Action 4", img: "https://image.tmdb.org/t/p/w500/zra8N9v9ORemS5i79S9Yvub9S9Y.jpg" }
    ],
    drama: [
      { id: 5, title: "Drama 1", img: "https://image.tmdb.org/t/p/w500/i9rEp9uB6ZpB6ZpB6ZpB6ZpB6Z.jpg" },
      { id: 6, title: "Drama 2", img: "https://image.tmdb.org/t/p/w500/xXpXpXpXpXpXpXpXpXpXpXpXp.jpg" },
      { id: 7, title: "Drama 3", img: "https://image.tmdb.org/t/p/w500/uP6M0M0M0M0M0M0M0M0M0M0M0.jpg" },
      { id: 8, title: "Drama 4", img: "https://image.tmdb.org/t/p/w500/vV6V6V6V6V6V6V6V6V6V6V6V6.jpg" }
    ],
    thriller: [
        { id: 9, title: "Thriller 1", img: "https://image.tmdb.org/t/p/w500/v79zh7v7zh7v7zh7v7zh7v7zh.jpg" },
        { id: 10, title: "Thriller 2", img: "https://image.tmdb.org/t/p/w500/w80w80w80w80w80w80w80w80.jpg" }
    ]
  };

  const getMovies = (catId) => {
    return movieData[catId] || [
      { id: Math.random(), img: `https://placehold.co/250x150/1e1e1e/72db73?text=${catId}+Movie+1` },
      { id: Math.random(), img: `https://placehold.co/250x150/1e1e1e/72db73?text=${catId}+Movie+2` },
      { id: Math.random(), img: `https://placehold.co/250x150/1e1e1e/72db73?text=${catId}+Movie+3` },
      { id: Math.random(), img: `https://placehold.co/250x150/1e1e1e/72db73?text=${catId}+Movie+4` },
    ];
  };

  return (
    <div className="movies-container">
      <header className="movies-header">
        <h1 className="app-title-small" onClick={() => navigate('/dashboard')}>Super App</h1>
        <div className="user-profile-icon" onClick={() => navigate('/dashboard')}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="nav-avatar" />
        </div>
      </header>

      <main className="movies-list">
        <p className="entertainment-text">Entertainment according to your choice</p>
        
        {selectedCategories.map(cat => (
          <div key={cat.id} className="movie-row">
            <h2 className="row-title">{cat.name}</h2>
            <div className="movie-grid">
              {getMovies(cat.id).map(movie => (
                <div key={movie.id} className="movie-card">
                  <img src={movie.img} alt="Movie" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default Movies;
