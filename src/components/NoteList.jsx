export default function NoteList({ notes, onDelete }) {
  return (
    <div className="note-list">
      {notes.map((note) => (
        <div className="note-item" key={note.id}>
          <div className="note-content">
            <p className="note-text">
              <span className="note-emoji">{note.emoji}</span>
              {note.text}
            </p>
            <span className="note-date">{note.createdAt}</span>
          </div>
          <button
            className="delete-button"
            onClick={() => onDelete(note.id)}
          >
            Xóa
          </button>
        </div>
      ))}
    </div>
  )
}
