import api from './api';

export const notesApi = {
  getNotes: (search = "") => api.get(`/notes${search ? `?search=${search}` : ""}`),
  getNote: (id) => api.get(`/notes/${id}`),
  createNote: (noteData) => api.post('/notes', noteData),
  updateNote: (id, noteData) => api.put(`/notes/${id}`, noteData),
  deleteNote: (id) => api.delete(`/notes/${id}`),
  searchNotes: (query) => api.get(`/notes?search=${query}`),
};