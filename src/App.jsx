import { useState, useEffect } from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import Header from './components/Header'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

const EMOJIS = ['📚', '⚡', '🔗', '🌙', '💾', '🎯', '🚀', '💡', '🔥', '✨', '📝', '🎨']

const DEFAULT_NOTES = [
  {
    id: 1,
    emoji: '📚',
    text: 'Học useState để quản lý state trong component',
    createdAt: '17/04/2026, 20:00',
  },
  {
    id: 2,
    emoji: '⚡',
    text: 'Tìm hiểu useEffect xử lý side effects',
    createdAt: '17/04/2026, 20:05',
  },
  {
    id: 3,
    emoji: '🔗',
    text: 'Thực hành Context API chia sẻ dữ liệu',
    createdAt: '17/04/2026, 20:10',
  },
  {
    id: 4,
    emoji: '🌙',
    text: 'Thêm chức năng Dark / Light mode',
    createdAt: '17/04/2026, 20:15',
  },
  {
    id: 5,
    emoji: '💾',
    text: 'Lưu dữ liệu vào localStorage bằng useEffect',
    createdAt: '17/04/2026, 20:20',
  },
]

function formatDateTime() {
  const now = new Date()
  const day = String(now.getDate()).padStart(2, '0')
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const year = now.getFullYear()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `${day}/${month}/${year}, ${hours}:${minutes}`
}

function AppContent() {
  const { theme } = useTheme()
  const [notes, setNotes] = useState([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    } else {
      setNotes(DEFAULT_NOTES)
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('notes', JSON.stringify(notes))
    }
  }, [notes, isLoaded])


  const addNote = (text) => {
    const randomEmoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
    const newNote = {
      id: Date.now(),
      emoji: randomEmoji,
      text,
      createdAt: formatDateTime(),
    }
    setNotes((prev) => [...prev, newNote])
  }

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }

  if (!isLoaded) return null

  return (
    <main className={`app-container ${theme}`}>
      {/* Header nhận noteCount qua props */}
      <Header noteCount={notes.length} />
      <div className="app-content">
        <NoteForm onAdd={addNote} />
        <NoteList notes={notes} onDelete={deleteNote} />
      </div>
    </main>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
