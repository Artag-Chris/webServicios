'use client'

import { useThemeStore } from '@/store/theme-store'

// Ejemplo de cómo usar la store en cualquier componente
export default function ThemeToggleExample() {
  const { theme, toggleTheme, setTheme } = useThemeStore()

  return (
    <div className="p-4 rounded-lg bg-gray-100 dark:bg-gray-800">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
        Control de Tema
      </h3>
      <p className="mb-4 text-gray-700 dark:text-gray-300">
        Tema actual: <span className="font-semibold">{theme}</span>
      </p>
      
      <div className="flex gap-2">
        <button 
          onClick={toggleTheme}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
        >
          Alternar Tema
        </button>
        
        <button 
          onClick={() => setTheme('light')}
          className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-colors"
        >
          Modo Claro
        </button>
        
        <button 
          onClick={() => setTheme('dark')}
          className="px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition-colors"
        >
          Modo Oscuro
        </button>
      </div>
    </div>
  )
}