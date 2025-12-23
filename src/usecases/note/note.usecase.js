import { Note } from "../../domain/entities/note.entity.js";

export const createNote = async (data, noteRepo) => {
  const noteEntity = new Note(data);
  const note = await noteRepo.create(noteEntity);
  return note;
};

export const getNotesByUser = async (ownerId, noteRepo, search = "") => {
  return await noteRepo.findByOwner(ownerId, search);
};

export const getNoteById = async (id, noteRepo) => {
  return await noteRepo.findById(id);
};

export const updateNote = async (id, data, noteRepo) => {
  return await noteRepo.update(id, data);
};

export const deleteNote = async (id, noteRepo) => {
  return await noteRepo.delete(id);
};
