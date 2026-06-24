import React from 'react';
import { useStore } from '../store/useStore';
import './UserProfileWidget.css';

const CATEGORY_COLORS = {
  Action: '#ff6b35',
  Comedy: '#ffd60a',
  Drama: '#c084fc',
  Music: '#34d399',
  Sports: '#60a5fa',
  Thriller: '#f87171',
  Fantasy: '#a78bfa',
  Romance: '#fb7185',
};

const CATEGORY_ICONS = {
  Action: '💥', Comedy: '😂', Drama: '🎭', Music: '🎵',
  Sports: '⚽', Thriller: '🔪', Fantasy: '🧙', Romance: '💖',
};

const UserProfileWidget = () => {
  const { user, categories } = useStore();

  const initials = user.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="card profile-widget">
      <div className="profile-banner" />
      <div className="profile-body">
        <div className="profile-avatar">{initials}</div>
        <h3 className="profile-name">{user.name}</h3>
        <p className="profile-username">@{user.username}</p>

        <div className="profile-info-list">
          <div className="profile-info-row">
            <span className="info-icon">✉</span>
            <span className="info-val">{user.email}</span>
          </div>
          <div className="profile-info-row">
            <span className="info-icon">📱</span>
            <span className="info-val">{user.mobile}</span>
          </div>
        </div>

        <div className="profile-divider" />

        <div className="profile-categories-section">
          <p className="profile-section-label">Interests</p>
          <div className="profile-category-chips">
            {categories.map((cat) => (
              <span
                key={cat}
                className="profile-chip"
                style={{ '--chip-color': CATEGORY_COLORS[cat] || '#6c63ff' }}
              >
                {CATEGORY_ICONS[cat]} {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileWidget;
