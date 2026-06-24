import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import './NotesWidget.css';

const NotesWidget = () => {
  const { notes, setNotes } = useStore();
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setNotes(e.target.value);
    setSaved(false);
  };

  const handleSave = () => {
    setNotes(notes);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    setNotes('');
    setSaved(false);
  };

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const charCount = notes.length;

  return (
    <div className="card notes-widget">
      <div className="widget-header">
        <span className="widget-title">Notes</span>
        <div className="notes-actions">
          {saved && <span className="notes-saved-badge">✓ Saved</span>}
          <button className="btn-ghost notes-clear-btn" onClick={handleClear} title="Clear notes">
            Clear
          </button>
          <button className="btn btn-primary notes-save-btn" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>

      <div className="notes-body">
        <textarea
          className="notes-textarea"
          value={notes}
          onChange={handleChange}
          placeholder="Jot down your thoughts… Notes are saved automatically in your browser."
          spellCheck
        />
        <div className="notes-footer">
          <span className="notes-meta">{wordCount} words · {charCount} chars</span>
          <span className="notes-persist-hint">💾 Auto-saved to browser</span>
        </div>
      </div>
    </div>
  );
};

export default NotesWidget;
