import React from 'react'
import { Sun, Moon } from 'lucide-react'

const ThemeToggle = ({ isDark, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className={`fixed top-20 right-4 z-50 p-3 rounded-full transition-all duration-300 transform hover:scale-110 ${
        isDark 
          ? 'bg-primary-800 text-yellow-400 hover:bg-primary-700' 
          : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
      }`}
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}

export default ThemeToggle
