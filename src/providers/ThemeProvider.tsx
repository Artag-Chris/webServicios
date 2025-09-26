'use client'

import { useEffect, useState } from 'react'
import { useThemeStore } from '@/stores/theme-store'

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const { theme } = useThemeStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      const root = window.document.documentElement
      
      // Remover clases de tema anteriores
      root.classList.remove('light', 'dark')
      
      // Añadir la clase del tema actual
      root.classList.add(theme)
      
      // Actualizar CSS custom properties
      if (theme === 'dark') {
        root.style.setProperty('--background', '#0a0a0a')
        root.style.setProperty('--foreground', '#ffffff')
        root.style.setProperty('--card', '#1a1a1a')
        root.style.setProperty('--card-foreground', '#ffffff')
        root.style.setProperty('--primary', '#10b981')
        root.style.setProperty('--primary-foreground', '#ffffff')
        root.style.setProperty('--secondary', '#374151')
        root.style.setProperty('--secondary-foreground', '#ffffff')
        root.style.setProperty('--muted', '#374151')
        root.style.setProperty('--muted-foreground', '#9ca3af')
        root.style.setProperty('--border', '#374151')
      } else {
        root.style.setProperty('--background', '#ffffff')
        root.style.setProperty('--foreground', '#0a0a0a')
        root.style.setProperty('--card', '#ffffff')
        root.style.setProperty('--card-foreground', '#0a0a0a')
        root.style.setProperty('--primary', '#10b981')
        root.style.setProperty('--primary-foreground', '#ffffff')
        root.style.setProperty('--secondary', '#f3f4f6')
        root.style.setProperty('--secondary-foreground', '#0a0a0a')
        root.style.setProperty('--muted', '#f3f4f6')
        root.style.setProperty('--muted-foreground', '#6b7280')
        root.style.setProperty('--border', '#e5e7eb')
      }
    }
  }, [theme, mounted])

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <div className={theme}>
      {children}
    </div>
  )
}