import React, { useState, useEffect, useRef } from 'react';
import './TimerWidget.css';

const pad = (n) => String(n).padStart(2, '0');

const TimerWidget = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  const totalSet = hours * 3600 + minutes * 60 + seconds;
  const progress = totalSeconds > 0 ? ((totalSeconds - remaining) / totalSeconds) * 100 : 0;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            setFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const handleStart = () => {
    if (remaining === 0) {
      const total = hours * 3600 + minutes * 60 + seconds;
      if (total === 0) return;
      setTotalSeconds(total);
      setRemaining(total);
    }
    setFinished(false);
    setRunning(true);
  };

  const handlePause = () => setRunning(false);

  const handleReset = () => {
    setRunning(false);
    setFinished(false);
    setRemaining(0);
    setTotalSeconds(0);
  };

  const displayH = Math.floor(remaining / 3600);
  const displayM = Math.floor((remaining % 3600) / 60);
  const displayS = remaining % 60;

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="card timer-widget">
      <div className="widget-header">
        <span className="widget-title">Timer</span>
        {finished && <span className="timer-done-badge">⏰ Done!</span>}
      </div>

      <div className="timer-body">
        <div className="timer-ring-container">
          <svg className="timer-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" className="ring-track" />
            <circle
              cx="60" cy="60" r="54"
              className="ring-progress"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="timer-display">
            {remaining > 0 || running ? (
              <>
                <span className="timer-digits">{pad(displayH)}:{pad(displayM)}:{pad(displayS)}</span>
              </>
            ) : (
              <span className="timer-idle">Set time</span>
            )}
          </div>
        </div>

        {!running && remaining === 0 && (
          <div className="timer-inputs">
            <div className="timer-input-group">
              <input
                type="number" min="0" max="23"
                className="timer-input"
                value={hours}
                onChange={(e) => setHours(Math.max(0, Math.min(23, +e.target.value)))}
              />
              <label className="timer-input-label">HH</label>
            </div>
            <div className="timer-sep">:</div>
            <div className="timer-input-group">
              <input
                type="number" min="0" max="59"
                className="timer-input"
                value={minutes}
                onChange={(e) => setMinutes(Math.max(0, Math.min(59, +e.target.value)))}
              />
              <label className="timer-input-label">MM</label>
            </div>
            <div className="timer-sep">:</div>
            <div className="timer-input-group">
              <input
                type="number" min="0" max="59"
                className="timer-input"
                value={seconds}
                onChange={(e) => setSeconds(Math.max(0, Math.min(59, +e.target.value)))}
              />
              <label className="timer-input-label">SS</label>
            </div>
          </div>
        )}

        <div className="timer-btns">
          {!running ? (
            <button className="btn btn-primary timer-btn" onClick={handleStart} disabled={totalSet === 0 && remaining === 0}>
              {remaining > 0 ? '▶ Resume' : '▶ Start'}
            </button>
          ) : (
            <button className="btn btn-ghost timer-btn" onClick={handlePause}>⏸ Pause</button>
          )}
          <button className="btn btn-ghost timer-btn" onClick={handleReset}>↺ Reset</button>
        </div>
      </div>
    </div>
  );
};

export default TimerWidget;
