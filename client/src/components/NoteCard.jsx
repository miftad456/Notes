import { Link } from "react-router-dom";

const NoteCard = ({ note, onDelete }) => {
  return (
    <div className="note-card">
      <div className="note-card-header">
        <Link to={`/notes/${note._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h4 className="note-title">{note.title}</h4>
        </Link>
        <span className="note-date">{new Date(note.createdAt).toLocaleDateString()}</span>
      </div>
      <div
        className="note-content"
        dangerouslySetInnerHTML={{ __html: note.content }}
      />
      <div className="note-actions">
        <button
          onClick={() => onDelete(note._id)}
          style={{
            background: '#f94144',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
