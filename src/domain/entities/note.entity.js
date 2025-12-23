export class Note {
  constructor({ title, content, ownerId }) {
    if (!title) throw new Error("Title is required");
    if (!content) throw new Error("Content is required");
    if (!ownerId) throw new Error("OwnerId is required");

    this.title = title;
    this.content = content;
    this.ownerId = ownerId;
  }
}
