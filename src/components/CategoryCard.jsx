import React from 'react';
import './CategoryCard.css';

const CategoryCard = ({ category, isSelected, onToggle }) => {
  const { label, icon, color } = category;

  return (
    <button
      className={`category-card ${isSelected ? 'selected' : ''}`}
      onClick={onToggle}
      style={{ '--cat-color': color }}
      type="button"
      aria-pressed={isSelected}
    >
      <div className="cat-check">{isSelected ? '✓' : ''}</div>
      <div className="cat-icon">{icon}</div>
      <div className="cat-label">{label}</div>
    </button>
  );
};

export default CategoryCard;
