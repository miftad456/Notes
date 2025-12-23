import { NoteModel } from "../models/note.model.js";

export const noteRepository = {
  create: async (note) => {
    const newNote = await NoteModel.create(note);
    return newNote;
  },

  findById: async (id) => {
    return await NoteModel.findById(id);
  },

  findByOwner: async (ownerId, search = "") => {
    const query = { ownerId };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ];
    }
    return await NoteModel.find(query);
  },

  update: async (id, data) => {
    return await NoteModel.findByIdAndUpdate(id, data, { new: true });
  },

  delete: async (id) => {
    return await NoteModel.findByIdAndDelete(id);
  }
};
