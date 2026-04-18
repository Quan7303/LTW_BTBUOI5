import { useState } from 'react'

export default function NoteForm({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd(text.trim())
      setText('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  return (
    <div className="note-input-container">
      <input
        type="text"
        className="note-input"
        placeholder="Nhập ghi chú mới..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="add-button" onClick={handleSubmit}>
        + Thêm
      </button>
    </div>
  )
}
