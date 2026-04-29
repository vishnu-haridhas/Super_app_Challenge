import React from 'react';
import './Widgets.css';

const ProfileWidget = () => {
  const userData = JSON.parse(localStorage.getItem('userData')) || {};
  const selectedCategories = JSON.parse(localStorage.getItem('selectedCategories')) || [];

  return (
    <div className="widget-card profile-widget">
      <div className="profile-img">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
      </div>
      <div className="profile-details">
        <p className="user-name">{userData.name || 'User Name'}</p>
        <p className="user-email">{userData.email || 'user@example.com'}</p>
        <p className="user-username">{userData.username || 'username'}</p>
        
        <div className="category-tags">
          {selectedCategories.map(cat => (
            <span key={cat.id} className="tag" style={{backgroundColor: '#9F94FF'}}>
              {cat.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileWidget;
