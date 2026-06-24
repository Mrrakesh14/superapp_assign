import React, { useState, useEffect, useRef } from 'react';
import { fetchTopHeadlines } from '../services/apiServices';
import './NewsWidget.css';

const MOCK_ARTICLES = [
  {
    title: 'Global Tech Summit Highlights AI Advancements',
    description: 'Leaders from around the world gathered to discuss the latest breakthroughs in artificial intelligence and machine learning.',
    source: { name: 'Tech Daily' },
    urlToImage: null,
    url: '#',
  },
  {
    title: 'Climate Conference Reaches New Agreements',
    description: 'World leaders have reached new climate agreements targeting carbon neutrality by 2040, marking a major step forward.',
    source: { name: 'World News' },
    urlToImage: null,
    url: '#',
  },
  {
    title: 'Space Exploration: New Milestones Achieved',
    description: 'Scientists celebrate as a new rover successfully lands on Mars, beginning its mission to explore the Martian surface.',
    source: { name: 'Science Today' },
    urlToImage: null,
    url: '#',
  },
  {
    title: 'Markets See Record Highs Amid Economic Growth',
    description: 'Stock markets around the globe hit record highs as economic indicators show continued growth and consumer confidence.',
    source: { name: 'Finance Now' },
    urlToImage: null,
    url: '#',
  },
];

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchTopHeadlines('general');
        const valid = data.filter((a) => a.title && a.title !== '[Removed]');
        setArticles(valid.length > 0 ? valid : MOCK_ARTICLES);
      } catch {
        setArticles(MOCK_ARTICLES);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (articles.length === 0 || paused) return;
    intervalRef.current = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % articles.length);
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, [articles, paused]);

  const goTo = (idx) => setCurrentIndex(idx);

  const current = articles[currentIndex];

  return (
    <div className="card news-widget">
      <div className="widget-header">
        <span className="widget-title">Latest News</span>
        <div className="news-controls">
          <div className="news-live-dot" />
          <span className="news-live-label">Live</span>
          <button
            className="btn-ghost news-pause-btn"
            onClick={() => setPaused((p) => !p)}
            title={paused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
          >
            {paused ? '▶' : '⏸'}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="widget-loading"><div className="spinner" /></div>
      ) : current ? (
        <div className="news-body">
          <div className="news-card fade-in" key={currentIndex}>
            <div className="news-source-row">
              <span className="news-source">{current.source?.name || 'News'}</span>
              <span className="news-index">{currentIndex + 1} / {articles.length}</span>
            </div>
            <h3 className="news-headline">{current.title}</h3>
            {current.description && (
              <p className="news-desc">{current.description}</p>
            )}
            {current.url && current.url !== '#' && (
              <a href={current.url} target="_blank" rel="noopener noreferrer" className="news-read-link">
                Read full story →
              </a>
            )}
          </div>

          <div className="news-dots">
            {articles.slice(0, 10).map((_, i) => (
              <button
                key={i}
                className={`news-dot ${i === currentIndex ? 'active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Article ${i + 1}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="news-empty">No articles available.</div>
      )}
    </div>
  );
};

export default NewsWidget;
