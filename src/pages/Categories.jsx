import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import CategoryCard from '../components/CategoryCard';
import './Categories.css';

const CATEGORIES = [
  { id: 'Action', label: 'Action', icon: '💥', color: '#ff6b35' },
  { id: 'Comedy', label: 'Comedy', icon: '😂', color: '#ffd60a' },
  { id: 'Drama', label: 'Drama', icon: '🎭', color: '#c084fc' },
  { id: 'Music', label: 'Music', icon: '🎵', color: '#34d399' },
  { id: 'Sports', label: 'Sports', icon: '⚽', color: '#60a5fa' },
  { id: 'Thriller', label: 'Thriller', icon: '🔪', color: '#f87171' },
  { id: 'Fantasy', label: 'Fantasy', icon: '🧙', color: '#a78bfa' },
  { id: 'Romance', label: 'Romance', icon: '💖', color: '#fb7185' },
];

const MIN_SELECTION = 3;

const Categories = () => {
  const { user, setCategories } = useStore();
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selected.length >= MIN_SELECTION) {
      setCategories(selected);
      navigate('/dashboard');
    }
  };

  const remaining = MIN_SELECTION - selected.length;

  return (
    <div className="categories-page fade-in">
      <header className="categories-header">
        <div className="categories-header-inner">
          <div className="header-brand">
            <div className="brand-logo">S</div>
            <span>Super App</span>
          </div>
          <div className="header-user">Hi, {user.name}! 👋</div>
        </div>
      </header>

      <main className="categories-main">
        <div className="categories-title-block">
          <h1>What do you enjoy?</h1>
          <p>
            Pick at least <strong>{MIN_SELECTION} categories</strong> to personalise your
            dashboard and movie recommendations.
          </p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isSelected={selected.includes(cat.id)}
              onToggle={() => toggle(cat.id)}
            />
          ))}
        </div>

        <div className="categories-footer">
          <div className="selection-status">
            {selected.length > 0 ? (
              <span>
                <strong>{selected.length}</strong> selected
                {remaining > 0 && ` — pick ${remaining} more`}
              </span>
            ) : (
              <span>Select at least {MIN_SELECTION} categories</span>
            )}
          </div>
          <button
            className="btn btn-primary categories-continue"
            disabled={selected.length < MIN_SELECTION}
            onClick={handleContinue}
          >
            Continue to Dashboard →
          </button>
        </div>
      </main>
    </div>
  );
};

export default Categories;
