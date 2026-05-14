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
      { id: 1, title: "Action 1", img: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=500" },
      { id: 2, title: "Action 2", img: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=500" },
      { id: 3, title: "Action 3", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=500" },
      { id: 4, title: "Action 4", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=500" }
    ],
    drama: [
      { id: 5, title: "Drama 1", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=500" },
      { id: 6, title: "Drama 2", img: "https://images.unsplash.com/photo-1497015289639-54688650d173?auto=format&fit=crop&q=80&w=500" },
      { id: 7, title: "Drama 3", img: "https://images.unsplash.com/photo-1512149177596-f817c7ef5d4c?auto=format&fit=crop&q=80&w=500" },
      { id: 8, title: "Drama 4", img: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=500" }
    ],
    thriller: [
      { id: 9, title: "Thriller 1", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=500" },
      { id: 10, title: "Thriller 2", img: "https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?auto=format&fit=crop&q=80&w=500" },
      { id: 11, title: "Thriller 3", img: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=500" },
      { id: 12, title: "Thriller 4", img: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&q=80&w=500" }
    ],
    romance: [
      { id: 13, title: "Romantic 1", img: "https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&q=80&w=500" },
      { id: 14, title: "Romantic 2", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=500" },
      { id: 15, title: "Romantic 3", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=500" },
      { id: 16, title: "Romantic 4", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=500" }
    ],

    horror: [
      { id: 17, title: "Horror 1", img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=500" },
      { id: 18, title: "Horror 2", img: "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?auto=format&fit=crop&q=80&w=500" },
      { id: 19, title: "Horror 3", img: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&q=80&w=500" },
      { id: 20, title: "Horror 4", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=500" }
    ],

    music: [
      { id: 21, title: "Music 1", img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80&w=500" },
      { id: 22, title: "Music 2", img: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=500" },
      { id: 23, title: "Music 3", img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=500" },
      { id: 24, title: "Music 4", img: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=500" }
    ],

    western: [
      { id: 25, title: "Western 1", img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=500" },
      { id: 26, title: "Western 2", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=500" },
      { id: 27, title: "Western 3", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=500" },
      { id: 28, title: "Western 4", img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=500" }
    ],

    fiction: [
      { id: 29, title: "Fiction 1", img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&q=80&w=500" },
      { id: 30, title: "Fiction 2", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=500" },
      { id: 31, title: "Fiction 3", img: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&q=80&w=500" },
      { id: 32, title: "Fiction 4", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=500" }
    ],

    fantasy: [
      { id: 33, title: "Fantasy 1", img: "https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?auto=format&fit=crop&q=80&w=500" },
      { id: 34, title: "Fantasy 2", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=500" },
      { id: 35, title: "Fantasy 3", img: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=500" },
      { id: 36, title: "Fantasy 4", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=500" }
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
