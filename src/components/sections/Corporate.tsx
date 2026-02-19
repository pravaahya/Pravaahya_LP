import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const Corporate = () => {
    return (
        <section className="bg-primary text-background section-padding">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                <div className="flex-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-secondary uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">B2B & Gifting</span>
                        <h2 className="text-4xl md:text-6xl mb-8 leading-tight text-background">
                            Gifts That Define <br /> Your Values.
                        </h2>
                        <p className="text-background/70 text-lg leading-relaxed font-light mb-10 max-w-lg">
                            Impress clients with gifts that meet your CSR goals. Verifiable impact, premium packaging, and culturally rich storytelling.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6">
                            <button className="bg-background text-primary px-8 py-4 rounded-sm uppercase tracking-widest text-xs font-semibold hover:bg-background/90 transition-colors">
                                Download Catalogue
                            </button>
                            <button className="border border-background/20 text-background px-8 py-4 rounded-sm uppercase tracking-widest text-xs font-semibold hover:bg-background/10 transition-colors">
                                Contact Sales
                            </button>
                        </div>
                    </motion.div>
                </div>

                <div className="flex-1 w-full max-w-md bg-background text-primary p-8 md:p-12 rounded-sm shadow-2xl">
                    <h3 className="text-2xl mb-8">Inquire About Bulk Orders</h3>
                    <form className="space-y-6">
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Name</label>
                            <input
                                type="text"
                                className="w-full bg-neutral-50 border-b border-primary/10 py-3 px-4 focus:border-primary outline-none transition-colors text-sm"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Company</label>
                            <input
                                type="text"
                                className="w-full bg-neutral-50 border-b border-primary/10 py-3 px-4 focus:border-primary outline-none transition-colors text-sm"
                                placeholder="Organization Name"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Quantity Needed</label>
                            <select className="w-full bg-neutral-50 border-b border-primary/10 py-3 px-4 focus:border-primary outline-none transition-colors text-sm appearance-none">
                                <option>50 - 100 units</option>
                                <option>100 - 500 units</option>
                                <option>500+ units</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase tracking-widest font-bold mb-2">Work Email</label>
                            <input
                                type="email"
                                className="w-full bg-neutral-50 border-b border-primary/10 py-3 px-4 focus:border-primary outline-none transition-colors text-sm"
                                placeholder="email@company.com"
                            />
                        </div>
                        <button className="btn-primary w-full mt-4">Submit Inquiry</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Corporate
