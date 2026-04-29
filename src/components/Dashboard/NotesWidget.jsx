import React, { useState, useEffect } from 'react';
import './Widgets.css';

const NotesWidget = () => {
  const [note, setNote] = useState(localStorage.getItem('userNote') || '');

  const handleChange = (e) => {
    setNote(e.target.value);
    localStorage.setItem('userNote', e.target.value);
  };

  return (
    <div className="widget-card notes-widget">
      <div className="notes-header">
        <h2>All notes</h2>
      </div>
      <textarea
        value={note}
        onChange={handleChange}
        placeholder="Type your notes here..."
      />
    </div>
  );
};

export default NotesWidget;
