import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { cn } from '@/lib/utils'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Shop', href: '/shop' },
        { name: 'Corporate', href: '/corporate' },
        { name: 'Our Story', href: '/story' },
    ]

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 w-full z-50 transition-all duration-300 px-6 md:px-12",
                    isScrolled ? "bg-background/90 backdrop-blur-md py-4 border-b border-primary/10" : "bg-transparent py-8"
                )}
            >
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo - PRD Sec 7.2 */}
                    <a href="/" className="text-2xl md:text-3xl font-playfair font-bold text-primary tracking-tighter">
                        PRAVAAHYA
                    </a>

                    {/* Desktop Nav - PRD Sec 7.2 */}
                    <nav className="hidden md:flex gap-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-[10px] uppercase tracking-[0.2em] font-montserrat font-semibold text-text hover:text-primary transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* Actions - PRD Sec 7.2 */}
                    <div className="flex items-center gap-6">
                        <button className="text-primary hover:opacity-70 transition-opacity">
                            <ShoppingCart size={20} strokeWidth={1.5} />
                        </button>
                        <button className="btn-primary hidden md:block">
                            Get Catalogue
                        </button>

                        {/* Mobile Toggle */}
                        <button
                            className="md:hidden text-primary"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu - PRD Sec 4.2.1 */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="fixed inset-0 z-[60] bg-primary text-background flex flex-col p-8"
                    >
                        <div className="flex justify-between items-center mb-16">
                            <span className="text-2xl font-playfair font-bold tracking-tighter">PRAVAAHYA</span>
                            <button onClick={() => setIsMobileMenuOpen(false)}>
                                <X size={32} />
                            </button>
                        </div>

                        <nav className="flex flex-col gap-8">
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-4xl font-playfair"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="mt-8 border border-background text-background py-4 uppercase tracking-widest text-xs"
                            >
                                Get Catalogue
                            </motion.button>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar
