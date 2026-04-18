import { useTheme } from '../context/ThemeContext'

export default function Header({ noteCount }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="app-header">
      <div className="header-left">
        <span className="header-icon">📒</span>
        <h1 className="header-title">Ghi Chú Cá Nhân</h1>
      </div>
      <div className="header-right">
        <span className="note-count">{noteCount} ghi chú</span>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
