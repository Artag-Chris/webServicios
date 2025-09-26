'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'

interface SmoothScrollProps {
  children: React.ReactNode
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    // Solo ejecutar en el cliente
    if (typeof window === 'undefined') return

    // Configurar animaciones de entrada simples con intersection observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          gsap.fromTo(entry.target, 
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
            }
          )
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    // Observar elementos con animación
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll')
    elementsToAnimate.forEach(el => observer.observe(el))

    // Cleanup
    return () => {
      observer.disconnect()
    }
  }, [])

  return <>{children}</>
}