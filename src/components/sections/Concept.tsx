import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const Concept = () => {
    return (
        <section className="bg-neutral-50">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch">
                {/* Text Content - PRD Sec 8.1.3 */}
                <div className="flex-1 section-padding flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
                            Luxury Shouldn't <br /> Cost the Earth.
                        </h2>
                        <p className="text-text text-lg leading-relaxed font-light max-w-lg">
                            We bridge the gap between raw recycling and refined living. Each piece carries a narrative of its origin—from discarded textile scraps to your coffee table.
                        </p>
                    </motion.div>
                </div>

                {/* Visual - PRD Sec 8.1.3 */}
                <div className="flex-1 min-h-[400px] relative">
                    <img
                        src="/images/pravaahya_texture_macro.png"
                        alt="Material Texture Macro"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    )
}

export default Concept
