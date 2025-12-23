import React, { createContext, useState, useContext, useCallback } from 'react';
import { notesApi } from '../api/notesApi';

const NoteContext = createContext();

export const useNotes = () => useContext(NoteContext);

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotes = useCallback(async (search = "") => {
    setLoading(true);
    try {
      const response = await notesApi.getNotes(search);
      setNotes(response.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = async (noteData) => {
    try {
      const response = await notesApi.createNote(noteData);
      setNotes(prevNotes => [response.data, ...prevNotes]);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create note');
      throw err;
    }
  };

  const updateNote = async (id, noteData) => {
    try {
      const response = await notesApi.updateNote(id, noteData);
      setNotes(prevNotes => prevNotes.map(note =>
        note._id === id ? response.data : note
      ));
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update note');
      throw err;
    }
  };

  const deleteNote = async (id) => {
    try {
      await notesApi.deleteNote(id);
      setNotes(prevNotes => prevNotes.filter(note => note._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete note');
      throw err;
    }
  };

  const searchNotes = async (query) => {
    setLoading(true);
    try {
      const response = await notesApi.searchNotes(query);
      setNotes(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const value = {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    searchNotes,
  };

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
};