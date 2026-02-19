import React from 'react'
import { Instagram, Linkedin, Twitter, MessageCircle } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-background pt-24 pb-12 px-6 md:px-12 border-t border-primary/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-3xl font-playfair font-bold text-primary tracking-tighter mb-8">PRAVAAHYA</h2>
                        <p className="text-text font-light leading-relaxed max-w-sm mb-8">
                            Heirloom sustainable home decor turned from waste into culturally rich artifacts. Crafting beauty from the remnants of the flow.
                        </p>
                        <div className="flex gap-6 text-primary/60">
                            <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} strokeWidth={1.5} /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} strokeWidth={1.5} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-8">Shop</h4>
                        <ul className="space-y-4 text-xs font-medium text-text/70 uppercase tracking-widest">
                            <li><a href="#" className="hover:text-primary transition-colors">Coasters</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Trays</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Vases</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Limited Drop</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-8">Company</h4>
                        <ul className="space-y-4 text-xs font-medium text-text/70 uppercase tracking-widest">
                            <li><a href="#" className="hover:text-primary transition-colors">Our Story</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Impact Report</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Corporate Gifting</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-8">Join the Flow</h4>
                        <p className="text-[10px] text-text/60 leading-relaxed mb-6">
                            Get updates on new drops and artisan stories.
                        </p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="bg-neutral-50 border border-primary/10 rounded-sm px-4 py-3 text-xs focus:outline-none focus:border-primary/30 transition-colors"
                            />
                            <button
                                type="submit"
                                className="bg-primary text-background py-3 rounded-sm text-[10px] uppercase tracking-widest font-bold hover:bg-primary-hover transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-12 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] uppercase tracking-widest text-text/40">© 2026 Pravaahya. All Rights Reserved.</p>
                    <div className="flex gap-8 text-[10px] uppercase tracking-widest text-text/40">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
