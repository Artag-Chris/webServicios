'use client'

import { useState, useEffect, useRef } from 'react'
import { useThemeStore } from '@/stores/theme-store'
import { gsap } from 'gsap'
import { Button } from '@/components/ui/button'
import { Moon, Sun, Menu, X } from 'lucide-react'

interface NavbarProps {
    logo?: string
    primaryColor?: string
}

export default function Navbar({
    logo = "Studiova.",
    primaryColor = "emerald",
}: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { theme, toggleTheme } = useThemeStore()
    const navbarRef = useRef<HTMLElement>(null)

    // Manejar scroll con transición suave
    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY > 10
            setIsScrolled(scrolled)

            // Animación suave del navbar con GSAP
            if (navbarRef.current) {
                gsap.to(navbarRef.current, {
                    duration: 0.3,
                    backgroundColor: scrolled ? '#10b981' : '#000000',
                    backdropFilter: scrolled ? 'blur(10px)' : 'blur(0px)',
                    boxShadow: scrolled ? '0 10px 15px -3px rgba(0, 0, 0, 0.1)' : '0 0 0 0 rgba(0, 0, 0, 0)',
                    ease: "power2.out"
                })
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const menuItems = [
        { name: 'Home', href: '#', icon: '⭐' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Blog', href: '#blog' },
        { name: 'Services', href: '#services' },
        { name: 'Contact', href: '#contact' },
        { name: 'Docs', href: '#docs' },
    ]

    // Función para manejar clicks de navegación con scroll suave
    const handleNavClick = (href: string, e: React.MouseEvent) => {
        e.preventDefault()

        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
            const targetId = href.replace('#', '')
            const target = document.getElementById(targetId)

            if (target) {
                const targetY = target.offsetTop - 80 // Offset para el navbar fijo
                window.scrollTo({ top: targetY, behavior: 'smooth' })
            }
        }

        // Cerrar el menú mobile si está abierto
        setIsMenuOpen(false)
    }

    return (
        <>
            <nav
                ref={navbarRef}
                className="fixed top-0 left-0 right-0 z-50 bg-black"
                style={{
                    transition: 'all 0.3s ease'
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <h1 className="text-xl font-bold text-white transition-colors duration-300">
                                {logo}
                            </h1>
                        </div>

                        {/* Right side buttons */}
                        <div className="flex items-center space-x-2">
                            {/* Theme toggle */}
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleTheme}
                                className="text-white hover:bg-white/20 transition-all duration-300"
                                aria-label="Toggle theme"
                            >
                                {theme === 'light' ? (
                                    <Moon className="h-5 w-5" />
                                ) : (
                                    <Sun className="h-5 w-5" />
                                )}
                            </Button>

                            {/* Hamburger menu button - Siempre visible */}
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-white hover:bg-white/20 transition-all duration-300"
                                aria-label="Toggle menu"
                            >
                                {isMenuOpen ? (
                                    <X className="h-6 w-6" />
                                ) : (
                                    <Menu className="h-6 w-6" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-50">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 transition-opacity duration-300"
                        onClick={() => setIsMenuOpen(false)}
                    />

                    {/* Menu Panel */}
                    <div
                        className="fixed right-0 top-0 h-full w-80 max-w-sm bg-card border-l shadow-xl transform transition-transform duration-300"
                        style={{
                            animation: isMenuOpen ? 'slideIn 0.3s ease-out' : 'slideOut 0.3s ease-in'
                        }}
                    >
                        <div className="flex flex-col h-full">
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 border-b">
                                <h2 className="text-lg font-semibold text-foreground">Menu</h2>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>

                            {/* Menu Items */}
                            <nav className="flex-1 p-4">
                                <ul className="space-y-2">
                                    {menuItems.map((item, index) => (
                                        <li key={item.name}>
                                            <a
                                                href={item.href}
                                                className={`flex items-center px-4 py-3 text-foreground hover:bg-muted rounded-md transition-all duration-200 ${
                                                    index === 0 ? 'text-primary' : ''
                                                }`}
                                                onClick={(e) => handleNavClick(item.href, e)}
                                            >
                                                {item.icon && (
                                                    <span className="mr-3 text-lg">{item.icon}</span>
                                                )}
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            {/* Auth Buttons */}
                            <div className="p-4 border-t">
                                <div className="flex space-x-3 mb-4">
                                    <Button variant="outline" className="flex-1">
                                        Sign In
                                    </Button>
                                    <Button className="flex-1">
                                        Sign Up
                                    </Button>
                                </div>

                                {/* Contact Info */}
                                <div className="text-sm text-muted-foreground space-y-1">
                                    <p className="hover:text-foreground transition-colors cursor-pointer">+1-212-456-7890</p>
                                    <p className="hover:text-foreground transition-colors cursor-pointer">info@wrappixel.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}