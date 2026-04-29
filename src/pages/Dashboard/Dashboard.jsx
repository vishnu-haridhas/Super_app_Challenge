import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileWidget from '../../components/Dashboard/ProfileWidget';
import WeatherWidget from '../../components/Dashboard/WeatherWidget';
import NewsWidget from '../../components/Dashboard/NewsWidget';
import NotesWidget from '../../components/Dashboard/NotesWidget';
import TimerWidget from '../../components/Dashboard/TimerWidget';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <div className="dashboard-main">
        <div className="area-profile"><ProfileWidget /></div>
        <div className="area-weather"><WeatherWidget /></div>
        <div className="area-notes"><NotesWidget /></div>
        <div className="area-news"><NewsWidget /></div>
        <div className="area-timer"><TimerWidget /></div>
      </div>
      <button className="browse-btn" onClick={() => navigate('/movies')}>Browse</button>
    </div>
  );
};

export default Dashboard;
