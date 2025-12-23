import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNotes } from '../../context/NoteContext';
import NoteCard from '../../components/NoteCard';
import Button from '../../components/common/Button/Button';
import Input from '../../components/common/Input/Input';
import './Notes.scss';

const Notes = () => {
  const { notes, loading, fetchNotes, deleteNote } = useNotes();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchNotes(searchTerm);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, fetchNotes]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await deleteNote(id);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading your notes...</p>
      </div>
    );
  }

  return (
    <div className="notes-container">
      <div className="notes-header">
        <div className="header-content">
          <h1>My Notes</h1>
          <p>You have {notes.length} notes</p>
        </div>
        <Link to="/notes/create">
          <Button variant="primary" icon="plus">
            Create Note
          </Button>
        </Link>
      </div>

      <div className="search-bar">
        <Input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon="search"
          clearable
        />
      </div>

      {notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No notes found</h3>
          <p>{searchTerm ? 'Try a different search term' : 'Create your first note to get started'}</p>
          {!searchTerm && (
            <Link to="/notes/create">
              <Button variant="primary">Create Note</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onDelete={() => handleDelete(note._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Notes;