import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true } // createdAt and updatedAt
);

// Make sure to export exactly as NoteModel
export const NoteModel = mongoose.model("Note", noteSchema);
