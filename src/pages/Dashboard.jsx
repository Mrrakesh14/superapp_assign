import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import UserProfileWidget from '../components/UserProfileWidget';
import WeatherWidget from '../components/WeatherWidget';
import NewsWidget from '../components/NewsWidget';
import TimerWidget from '../components/TimerWidget';
import NotesWidget from '../components/NotesWidget';
import './Dashboard.css';

const Dashboard = () => {
  const { user, resetStore } = useStore();

  return (
    <div className="dashboard-page fade-in">
      <header className="dashboard-header">
        <div className="dashboard-header-inner">
          <div className="header-brand">
            <div className="brand-logo">S</div>
            <span>Super App</span>
          </div>
          <nav className="dashboard-nav">
            <Link to="/dashboard" className="nav-link active">Dashboard</Link>
            <Link to="/movies" className="nav-link">Entertainment</Link>
          </nav>
          <button className="btn btn-ghost header-logout" onClick={resetStore}>
            Sign out
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-welcome">
          <h1>Good day, <span className="accent-name">{user.name}</span> ✨</h1>
          <p>Here's your personalised dashboard.</p>
        </div>

        <div className="dashboard-grid">
          <div className="grid-profile">
            <UserProfileWidget />
          </div>
          <div className="grid-weather">
            <WeatherWidget />
          </div>
          <div className="grid-news">
            <NewsWidget />
          </div>
          <div className="grid-timer">
            <TimerWidget />
          </div>
          <div className="grid-notes">
            <NotesWidget />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
