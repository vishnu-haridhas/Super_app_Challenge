import React, { useState, useEffect } from 'react';
import { Play, Pause, ChevronUp, ChevronDown } from 'lucide-react';
import './Widgets.css';

const TimerWidget = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  useEffect(() => {
    let interval;
    if (isRunning && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds(prev => prev - 1);
      }, 1000);
    } else if (remainingSeconds === 0) {
      setIsRunning(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, remainingSeconds]);

  const startTimer = () => {
    if (!isRunning) {
      const total = hours * 3600 + minutes * 60 + seconds;
      if (total > 0) {
        setTotalSeconds(total);
        setRemainingSeconds(total);
        setIsRunning(true);
      }
    } else {
      setIsRunning(false);
    }
  };

  const formatTime = (total) => {
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = totalSeconds > 0 ? (remainingSeconds / totalSeconds) * 100 : 0;

  return (
    <div className="widget-card timer-widget">
      <div className="timer-left">
        <div className="timer-circle">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" className="circle-bg" />
            <circle
              cx="50" cy="50" r="45"
              className="circle-progress"
              style={{ strokeDashoffset: `${283 - (283 * progress) / 100}` }}
            />
          </svg>
          <div className="time-display">{formatTime(remainingSeconds)}</div>
        </div>
      </div>
      <div className="timer-right">
        <div className="time-controls">
          <div className="control-group">
            <p>Hours</p>
            <ChevronUp onClick={() => !isRunning && setHours(h => Math.min(h + 1, 23))} />
            <span>{hours.toString().padStart(2, '0')}</span>
            <ChevronDown onClick={() => !isRunning && setHours(h => Math.max(h - 1, 0))} />
          </div>
          <span className="colon">:</span>
          <div className="control-group">
            <p>Minutes</p>
            <ChevronUp onClick={() => !isRunning && setMinutes(m => Math.min(m + 1, 59))} />
            <span>{minutes.toString().padStart(2, '0')}</span>
            <ChevronDown onClick={() => !isRunning && setMinutes(m => Math.max(m - 1, 0))} />
          </div>
          <span className="colon">:</span>
          <div className="control-group">
            <p>Seconds</p>
            <ChevronUp onClick={() => !isRunning && setSeconds(s => Math.min(s + 1, 59))} />
            <span>{seconds.toString().padStart(2, '0')}</span>
            <ChevronDown onClick={() => !isRunning && setSeconds(s => Math.max(s - 1, 0))} />
          </div>
        </div>
        <button className="timer-btn" onClick={startTimer}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
      </div>
    </div>
  );
};

export default TimerWidget;
