# Web de Servicios - Proyecto con shadcn/ui y Sistema de Temas Mejorado

Este proyecto ha sido completamente actualizado con shadcn/ui, sistema de temas mejorado y una estructura organizacional optimizada.

## 🌟 Características Implementadas

### 🎨 **Sistema de Temas Mejorado**
- **Store reorganizada**: `src/stores/theme-store.ts`
- **ThemeProvider actualizado**: `src/providers/ThemeProvider.tsx`
- **Temas completamente funcionales**:
  - **Light Mode**: Fondos blancos con texto negro
  - **Dark Mode**: Fondos negros con texto blanco
  - **Persistencia** automática en localStorage
  - **Transiciones suaves** entre temas

### 🧩 **shadcn/ui Integración**
- **Componentes profesionales**: Sistema de design consistente
- **Button component**: Botones con variantes y tamaños
- **Iconos Lucide**: Sol/Luna para toggle de tema
- **Menu/X icons**: Iconos profesionales para el menú hamburguesa
- **Color system**: Variables CSS personalizadas
- **Responsive**: Funciona perfecto en todos los dispositivos

### 🧭 **Navbar Completamente Rediseñado**
- **shadcn Button components** en lugar de botones HTML
- **Iconos profesionales**: Moon/Sun para tema, Menu/X para navegación
- **Siempre hamburguesa**: Botón visible en todas las vistas
- **Tema funcional**: 
  - Light mode → Muestra icono Luna
  - Dark mode → Muestra icono Sol
- **Menú adaptativo**: Colores se ajustan automáticamente al tema
- **Transiciones GSAP**: Animaciones suaves

### 📁 **Estructura Reorganizada**
```
src/
├── stores/               # 📦 Estado global (Zustand)
│   ├── theme-store.ts
│   └── index.ts
├── providers/            # 🔌 Context Providers  
│   ├── ThemeProvider.tsx
│   └── index.ts
├── components/
│   ├── ui/              # 🎨 shadcn/ui components
│   │   └── button.tsx
│   ├── Navbar.tsx       # 🧭 Navbar mejorado
│   ├── SmoothScroll.tsx
│   └── index.ts
└── lib/
    └── utils.ts         # 🛠️ Utilidades shadcn
```

## 🚀 **Uso del Sistema de Temas**

### Toggle Theme Button
```tsx
import { useThemeStore } from '@/stores/theme-store'
import { Button } from '@/components/ui/button'
import { Moon, Sun } from 'lucide-react'

function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore()
  
  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      {theme === 'light' ? <Moon /> : <Sun />}
    </Button>
  )
}
```

### Usar colores de tema
```tsx
// Estos colores cambian automáticamente con el tema
<div className="bg-background text-foreground">
  <div className="bg-card text-card-foreground">
    <Button className="bg-primary text-primary-foreground">
      Botón con tema
    </Button>
  </div>
</div>
```

## 🎨 **Sistema de Colores**

### Light Mode
- **Background**: Blanco (#ffffff)
- **Foreground**: Negro (#0a0a0a) 
- **Card**: Blanco con borde sutil
- **Primary**: Emerald (#10b981)
- **Muted**: Gris claro para texto secundario

### Dark Mode  
- **Background**: Negro (#0a0a0a)
- **Foreground**: Blanco (#ffffff)
- **Card**: Gris oscuro (#1a1a1a)
- **Primary**: Emerald (#10b981)
- **Muted**: Gris para texto secundario

## 🧩 **shadcn/ui Components**

### Button Variants
```tsx
import { Button } from '@/components/ui/button'

// Variantes disponibles
<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// Tamaños
<Button size="default">Default</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon">Icon</Button>
```

## 📱 **Navbar Mejorado**

### Características
✅ **Botón hamburguesa siempre visible**  
✅ **Toggle de tema funcional** (Sol/Luna)  
✅ **Iconos profesionales** (Lucide React)  
✅ **Menú adaptativo** (colores automáticos según tema)  
✅ **shadcn Button components**  
✅ **Transiciones suaves** con GSAP  
✅ **Responsive design**  

### Props simplificadas
```tsx
<Navbar 
  logo="Tu Marca" 
  primaryColor="emerald" 
/>
```

## 🎯 **Páginas con Tema Completo**

- **Fondos adaptativos**: `bg-background`, `bg-card`
- **Textos adaptativos**: `text-foreground`, `text-muted-foreground`
- **Borders**: `border` se ajusta automáticamente
- **Cards**: `bg-card` con `text-card-foreground`
- **Botones**: Usan el sistema de colores de shadcn

## 🛠️ **Scripts Disponibles**

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm start            # Servidor de producción
npm run lint         # Linter
```

## 📦 **Dependencias Añadidas**

```json
{
  "lucide-react": "^0.xxx.x",     // Iconos profesionales
  "@radix-ui/react-slot": "^x.x.x", // shadcn dependency
  "class-variance-authority": "^x.x.x", // shadcn styling
  "clsx": "^x.x.x",               // Class utilities
  "tailwind-merge": "^x.x.x"      // Tailwind class merging
}
```

## ✅ **Funcionalidades Implementadas**

✅ **shadcn/ui Button components** reemplazan botones HTML  
✅ **Sistema de temas completo** (light/dark) funcional  
✅ **Toggle theme button** con iconos Sol/Luna  
✅ **Navbar actualizado** con iconos profesionales  
✅ **Store reorganizada** en `src/stores/`  
✅ **ThemeProvider movido** a `src/providers/`  
✅ **Colores adaptativos** en toda la aplicación  
✅ **Persistencia de tema** en localStorage  
✅ **Estructura organizacional** mejorada  

## 🎨 **Antes vs Después**

### Antes
- Botones HTML básicos
- Colores hardcodeados
- Toggle de tema no funcional
- Estructura desorganizada
- Temas no persistentes

### Después  
- shadcn Button components profesionales
- Sistema de colores dinámico
- Toggle funcional con iconos
- Estructura modular organizada
- Persistencia automática de temas
- Design system consistente

¡El proyecto está completamente modernizado y listo para producción! 🚀

## 🌐 **Demo**
Ejecuta `npm run dev` y ve a `http://localhost:3000` para ver todos los cambios en acción.

**Prueba el toggle de tema**: Click en el icono Sol/Luna en el navbar para ver el cambio completo de colores en toda la aplicación.