import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const StoryCard = () => {
    return (
        <section className="section-padding bg-background overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                {/* Visual - PRD Sec 8.1.6 */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 relative"
                >
                    <div className="aspect-[4/3] bg-neutral-50 border border-accent/20 flex items-center justify-center p-8">
                        <div className="bg-background w-full h-full shadow-2xl border border-accent/10 flex flex-col p-8 md:p-12 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rotate-45 -translate-y-12 translate-x-12" />
                            <div className="text-[10px] uppercase tracking-[0.3em] text-accent mb-8">The Pravaahya Origin</div>
                            <h4 className="text-2xl md:text-3xl mb-6 font-playfair">Artifact #2401-B</h4>
                            <div className="space-y-4 text-text/70 text-xs font-light leading-relaxed">
                                <p>Material Source: Reclaimed Teak Shavings, Mumbai West.</p>
                                <p>Artisan Cluster: Sadhana Women's Collective, Rajasthan.</p>
                                <p>Impact: 450g Carbon Sequestered.</p>
                            </div>
                            <div className="mt-auto pt-8 border-t border-accent/10 flex justify-between items-end">
                                <div className="text-[8px] uppercase tracking-widest leading-loose">
                                    Every piece tells a story. <br /> Scan to meet the maker.
                                </div>
                                <div className="w-12 h-12 bg-primary/10 rounded-sm" />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Content - PRD Sec 8.1.6 */}
                <div className="flex-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl mb-8">More Than Decor.</h2>
                        <p className="text-text text-lg leading-relaxed font-light mb-10">
                            Every Pravaahya piece comes with a physical Story Card tracking its journey from landfill to luxury. We believe in absolute transparency—knowing where your objects come from is the ultimate high-end experience.
                        </p>
                        <button className="btn-secondary">Learn Our Process</button>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default StoryCard
