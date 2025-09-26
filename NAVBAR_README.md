# Web de Servicios - Proyecto con Navbar Mejorado y Animaciones GSAP

Este proyecto incluye una implementación completa de una navegación responsive con modo oscuro/claro usando Zustand para el manejo del estado y GSAP para animaciones suaves.

## 🌟 Características Implementadas

### 🎨 Store de Tema (Zustand)
- **Ubicación**: `src/store/theme-store.ts`
- **Funcionalidades**:
  - Cambio entre modo claro y oscuro
  - Persistencia en localStorage
  - Estado global accesible desde cualquier componente

### 🧭 Componente Navbar Mejorado
- **Ubicación**: `src/components/Navbar.tsx`
- **Características**:
  - **Botón hamburguesa siempre visible**: En todas las vistas (mobile y desktop)
  - **Transición suave**: Cambio gradual de negro a esmeralda usando GSAP
  - **Animación del menú**: Slide-in suave desde la derecha
  - **Botón hamburguesa animado**: Transformación a "X" cuando está abierto
  - **Scroll suave**: Navegación fluida entre secciones
  - **Totalmente personalizable**: Colores configurables via props

### 🎭 Animaciones GSAP
- **SmoothScroll Component**: `src/components/SmoothScroll.tsx`
- **Características**:
  - Animaciones de entrada para cada sección
  - Intersection Observer para mejor rendimiento
  - Transiciones suaves entre elementos
  - Optimización GPU para fluidez

### 📱 Menú Mobile Mejorado
- Slide-in animado desde la derecha
- Backdrop con transición de opacity
- Lista de navegación con hover effects
- Botones de Sign In/Sign Up estilizados
- Información de contacto
- Icono de estrella verde esmeralda en "Home"
- Scroll suave al hacer click en los enlaces

## 🚀 Uso del Componente Navbar

```tsx
import Navbar from '@/components/Navbar'

// Uso básico - Siempre muestra botón hamburguesa
<Navbar />

// Uso personalizado
<Navbar 
  logo="Tu Logo"
  primaryColor="emerald"    // Color para el scroll (esmeralda por defecto)
  textColor="white"         // Color del texto
  accentColor="emerald"     // Color de acentos y hover
/>
```

## 🎯 Uso de la Store de Tema

```tsx
'use client'
import { useThemeStore } from '@/store/theme-store'

export function MiComponente() {
  const { theme, toggleTheme, setTheme } = useThemeStore()
  
  return (
    <div>
      <p>Tema actual: {theme}</p>
      <button onClick={toggleTheme}>Alternar Tema</button>
      <button onClick={() => setTheme('dark')}>Modo Oscuro</button>
      <button onClick={() => setTheme('light')}>Modo Claro</button>
    </div>
  )
}
```

## 🎨 Personalización de Colores

El componente Navbar acepta las siguientes props para personalización:

- `logo`: Texto del logo (default: "Studiova.")
- `primaryColor`: Color de Tailwind para el navbar al hacer scroll (default: "emerald")
- `textColor`: Color del texto (default: "white")
- `accentColor`: Color para elementos de acento (default: "emerald")

### Colores recomendados:
- `emerald` (implementado por defecto)
- `blue`, `indigo`, `purple`, `pink`
- `red`, `orange`, `yellow`, `green`
- `teal`, `cyan`, `sky`

## 🎭 Animaciones Implementadas

### Navbar
- **Transición de color**: Negro → Esmeralda con GSAP
- **Backdrop blur**: Efecto de desenfoque progresivo
- **Shadow**: Sombra que aparece gradualmente

### Botón Hamburguesa
- **Transformación**: Barras → X con CSS transforms
- **Hover effects**: Cambio de color suave
- **Feedback visual**: Estados claros para el usuario

### Menú Mobile
- **Slide-in/out**: Animación desde la derecha
- **Backdrop fade**: Aparición/desaparición del fondo
- **Item hover**: Efectos en elementos del menú

### Contenido de la Página
- **Scroll animations**: Elementos aparecen al hacer scroll
- **Intersection Observer**: Optimizado para rendimiento
- **Hover effects**: Escalado y sombras en elementos

## 📦 Estructura del Proyecto

```
src/
├── app/
│   ├── globals.css      # Estilos globales con animaciones
│   ├── layout.tsx       # Layout con ThemeProvider y SmoothScroll
│   └── page.tsx         # Página principal con clases de animación
├── components/
│   ├── Navbar.tsx           # Navbar con animaciones GSAP
│   ├── ThemeProvider.tsx    # Provider para hidratación del tema
│   ├── SmoothScroll.tsx     # Componente de animaciones
│   ├── ThemeToggleExample.tsx # Ejemplo de uso de la store
│   └── index.ts             # Exportaciones
└── store/
    └── theme-store.ts   # Store de Zustand para el tema
```

## 🛠️ Scripts Disponibles

```bash
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Construir para producción
npm start            # Iniciar servidor de producción
npm run lint         # Ejecutar linter
```

## 🎯 Características Técnicas

- **Next.js 15** con App Router
- **Tailwind CSS 4** para estilos responsive
- **Zustand** para manejo de estado global
- **GSAP** para animaciones fluidas
- **TypeScript** para tipado fuerte
- **Responsive Design** mobile-first
- **Dark Mode** con persistencia
- **Smooth Animations** optimizadas para GPU
- **SEO Optimizado**

## 📱 Comportamiento Responsive

- **Todas las vistas**: Botón hamburguesa siempre visible
- **Menu slide**: Desde la derecha en todas las resoluciones
- **Transiciones**: Suaves en todos los dispositivos
- **Touch-friendly**: Optimizado para dispositivos táctiles

## 🎨 Temas y Colores

El proyecto incluye:
- Variables CSS personalizadas para colores
- Soporte completo para dark mode
- Transiciones suaves entre temas con GSAP
- Persistencia del tema seleccionado
- Color esmeralda como principal (reemplazando verde)

## 🔧 Configuración Adicional

### Tailwind Config
El archivo `tailwind.config.ts` incluye:
- Modo dark habilitado con clase
- Colores personalizados (esmeralda)
- Fuentes configuradas
- Contenido optimizado

### GSAP Integración
- Animaciones de scroll suave
- Transiciones de navbar con GPU acceleration
- Intersection Observer para mejor performance
- Cleanup automático para evitar memory leaks

## 📋 Características Específicas Implementadas

✅ **Botón hamburguesa siempre visible** (en todas las vistas)  
✅ **Transición suave** negro → esmeralda (no abrupta)  
✅ **GSAP para scroll mejorado** y animaciones fluidas  
✅ **Menu slide desde la derecha** como en la imagen de referencia  
✅ **Color esmeralda** en lugar del verde original  
✅ **Store de Zustand** para temas light/dark  
✅ **Animaciones optimizadas** para mejor UX  

¡El proyecto está completamente optimizado y listo para usar! 🚀