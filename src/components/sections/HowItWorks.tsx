import React from 'react'
import { motion } from 'framer-motion'
import { Recycle, Hammer, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
    {
        icon: Recycle,
        title: 'Sourcing',
        description: 'Reclaiming specific waste streams from timber yards and textile mills.'
    },
    {
        icon: Hammer,
        title: 'Crafting',
        description: 'Handmade by artisan clusters, blending ancient techniques with modern design.'
    },
    {
        icon: Heart,
        title: 'Living',
        description: 'A second life in your home, carrying a legacy of circularity and craft.'
    }
]

const HowItWorks = () => {
    return (
        <section className="section-padding bg-neutral-50 text-center">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-4xl md:text-5xl mb-4">The Flow</h2>
                    <p className="text-text font-light">From landfill to luxury: Our circular journey.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="flex flex-col items-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-8 border border-primary/10">
                                <step.icon size={28} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-2xl mb-4">{step.title}</h3>
                            <p className="text-text text-sm leading-relaxed font-light max-w-xs mx-auto">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks
