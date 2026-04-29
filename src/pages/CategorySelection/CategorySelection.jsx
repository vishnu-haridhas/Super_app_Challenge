import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, TriangleAlert } from 'lucide-react';
import './CategorySelection.css';

const categories = [
  { id: 'action', name: 'Action', color: '#FF5209' },
  { id: 'drama', name: 'Drama', color: '#D7A234' },
  { id: 'romance', name: 'Romance', color: '#148A08' },
  { id: 'thriller', name: 'Thriller', color: '#84C2FF' },
  { id: 'western', name: 'Western', color: '#912500' },
  { id: 'horror', name: 'Horror', color: '#7358FF' },
  { id: 'fantasy', name: 'Fantasy', color: '#FF4ADE' },
  { id: 'music', name: 'Music', color: '#E61E32' },
  { id: 'fiction', name: 'Fiction', color: '#6CD061' },
];

const CategorySelection = () => {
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
              <div className="card-placeholder">
                {/* Image or Icon could go here */}
              </div>
            </div>
          ))}
        </div>
        <button className="next-btn" onClick={handleNext}>Next Page</button>
      </div>
    </div>
  );
};

export default CategorySelection;
