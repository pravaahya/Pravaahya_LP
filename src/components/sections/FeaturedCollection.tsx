import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const products = [
    {
        id: 1,
        name: 'The Coaster Set',
        material: 'Wood Shavings',
        price: '₹1,200',
        wasteDiverted: '50g',
        image: '/images/product_coaster.png'
    },
    {
        id: 2,
        name: 'The Organizer Tray',
        material: 'Textile Waste',
        price: '₹2,400',
        wasteDiverted: '150g',
        image: '/images/product_tray.png'
    },
    {
        id: 3,
        name: 'The Accent Vase',
        material: 'Mixed Media',
        price: '₹3,800',
        wasteDiverted: '300g',
        image: '/images/product_vase.png'
    }
]

const FeaturedCollection = () => {
    return (
        <section className="section-padding bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <h2 className="text-3xl md:text-5xl mb-4">Featured Collection</h2>
                        <p className="text-text font-light">Curated from the flow of waste.</p>
                    </div>
                    <button className="text-xs uppercase tracking-widest font-semibold border-b border-primary pb-1 hover:text-primary/70 transition-colors">
                        View All
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {products.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            className="group"
                        >
                            <div className="aspect-[4/5] bg-neutral-50 mb-6 overflow-hidden relative">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className="bg-background/80 backdrop-blur-sm px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-secondary">
                                        Diverted {product.wasteDiverted} Waste
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl mb-1">{product.name}</h3>
                                    <p className="text-xs text-text/60 uppercase tracking-widest">{product.material}</p>
                                </div>
                                <span className="text-primary font-medium">{product.price}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeaturedCollection
