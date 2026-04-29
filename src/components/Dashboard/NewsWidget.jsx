import React, { useState, useEffect } from 'react';
import './Widgets.css';

const NewsWidget = () => {
  const [news, setNews] = useState(null);

  useEffect(() => {

    setTimeout(() => {
      setNews({
        title: "Mountain Paths",
        description: "Explore the serene and breathtaking mountain paths that offer peace and adventure to every traveler. These trails are not just routes but experiences that connect you with nature in its purest form.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      });
    }, 1200);
  }, []);

  if (!news) return <div className="widget-card news-widget loading">Loading News...</div>;

  return (
    <div className="widget-card news-widget">
      <div className="news-image-container">
        <img src={news.image} alt="News" />
        <div className="news-overlay">
          <h3>{news.title}</h3>
          <span>{news.date} | {news.time}</span>
        </div>
      </div>
      <div className="news-content">
        <p>{news.description}</p>
      </div>
    </div>
  );
};

export default NewsWidget;
