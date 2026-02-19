import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const stats = [
    { label: "Artisans Supported", value: "100+" },
    { label: "Waste Diverted", value: "500kg" },
    { label: "States Impacted", value: "5" },
    { label: "Stories Told", value: "10k+" },
]

const TrustBar: React.FC = () => {
    return (
        <section className="py-12 bg-neutral-50 border-y border-accent/10">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary/40 text-center mb-8">
                    Our Collective Impact
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="text-2xl md:text-3xl font-playfair font-bold text-primary mb-1">
                                {stat.value}
                            </div>
                            <div className="text-[10px] uppercase tracking-widest text-text/60">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TrustBar
