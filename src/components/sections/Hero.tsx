import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface HeroProps {
    className?: string
}

const Hero: React.FC<HeroProps> = ({ className }) => {
    return (
        <section
            className={cn(
                "relative min-h-[90vh] flex items-center justify-center overflow-hidden",
                className
            )}
        >
            {/* Background Visual - PRD Sec 8.1.1 */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/pravaahya_hero_bg.png"
                    alt="Pravaahya Craftsmanship"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]" />
            </div>

            {/* Content - PRD Sec 8.1.1 */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-8xl mb-6 font-playfair text-primary leading-tight"
                >
                    From The Flow <br /> to Your Home
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="max-w-2xl mx-auto text-lg md:text-xl text-text mb-12 font-montserrat font-light leading-relaxed"
                >
                    Heirloom-quality decor crafted from the silent remnants of timber and textile.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <button className="btn-primary w-full sm:w-auto">
                        Collect the Story
                    </button>
                    <button className="btn-secondary w-full sm:w-auto">
                        Corporate Gifting
                    </button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary opacity-50"
            >
                <div className="w-[1px] h-12 bg-primary mx-auto" />
            </motion.div>
        </section>
    )
}

export default Hero
