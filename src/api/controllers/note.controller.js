import { createNote, getNotesByUser, getNoteById, updateNote, deleteNote } from "../../usecases/note/note.usecase.js";
import { noteRepository } from "../../infrastructure/repositories/note.repository.js";

export const create = async (req, res) => {
  try {
    const note = await createNote({ ...req.body, ownerId: req.user.id }, noteRepository);
    res.json({ message: "Note created successfully", note });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const { search } = req.query;
    const notes = await getNotesByUser(req.user.id, noteRepository, search);
    res.json(notes);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getById = async (req, res) => {
  try {
    const note = await getNoteById(req.params.id, noteRepository);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const update = async (req, res) => {
  try {
    const note = await updateNote(req.params.id, req.body, noteRepository);
    res.json({ message: "Note updated successfully", note });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const remove = async (req, res) => {
  try {
    await deleteNote(req.params.id, noteRepository);
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
