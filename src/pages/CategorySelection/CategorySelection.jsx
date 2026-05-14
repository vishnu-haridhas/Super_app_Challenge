import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, TriangleAlert } from 'lucide-react';
import './CategorySelection.css';



const categories = [
  {
    id: 'action',
    name: 'Action',
    color: '#FF5209',
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'drama',
    name: 'Drama',
    color: '#D7A234',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'romance',
    name: 'Romance',
    color: '#148A08',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'thriller',
    name: 'Thriller',
    color: '#84C2FF',
    image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'western',
    name: 'Western',
    color: '#912500',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'horror',
    name: 'Horror',
    color: '#7358FF',
    image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'fantasy',
    name: 'Fantasy',
    color: '#FF4ADE',
    image: 'https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'music',
    name: 'Music',
    color: '#E61E32',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&q=80&w=300'
  },

  {
    id: 'fiction',
    name: 'Fiction',
    color: '#6CD061',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=300'
  }
];

const CategorySelection = (props) => {
  const [selected, setSelected] = useState([]);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const toggleCategory = (cat) => {
    if (selected.find(c => c.id === cat.id)) {
      setSelected(selected.filter(c => c.id !== cat.id));
    } else {
      setSelected([...selected, cat]);
    }
  };

  const handleNext = () => {
    if (selected.length < 3) {
      setError(true);
    } else {
      localStorage.setItem('selectedCategories', JSON.stringify(selected));
      if (props.onSelection) props.onSelection();
      navigate('/dashboard');
    }
  };

  return (
    <div className="category-container">
      <div className="category-left">
        <h1 className="app-title-small">Super App</h1>
        <h2 className="selection-title">Choose your entertainment category</h2>

        <div className="selected-chips">
          {selected.map(cat => (
            <div key={cat.id} className="chip" style={{ backgroundColor: cat.color }}>
              {cat.name}
              <X size={14} onClick={() => toggleCategory(cat)} className="chip-remove" />
            </div>
          ))}
        </div>

        {error && selected.length < 3 && (
          <div className="error-message">
            <TriangleAlert size={16} />
            Minimum 3 categories required
          </div>
        )}
      </div>

      <div className="category-right">
        <div className="category-grid">
          {categories.map(cat => (
            <div
              key={cat.id}
              className={`category-card ${selected.find(c => c.id === cat.id) ? 'selected' : ''}`}
              style={{ backgroundColor: cat.color }}
              onClick={() => toggleCategory(cat)}
            >
              <h3>{cat.name}</h3>
              <img src={cat.image} alt={cat.name} className="category-image" />
            </div>
          ))}
        </div>
        <div className="button-group">
          <button className="logout-btn" onClick={() => { localStorage.removeItem('userData'); window.location.href = '/'; }}>Logout</button>
          <button className="next-btn" onClick={handleNext}>Next Page</button>
        </div>
      </div>
    </div>
  );
};

export default CategorySelection;
