import React from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import TrustBar from './components/sections/TrustBar'
import Concept from './components/sections/Concept'
import FeaturedCollection from './components/sections/FeaturedCollection'
import HowItWorks from './components/sections/HowItWorks'
import StoryCard from './components/sections/StoryCard'
import Corporate from './components/sections/Corporate'
import Footer from './components/layout/Footer'

function App() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main>
                <Hero />
                <TrustBar />
                <Concept />
                <FeaturedCollection />
                <HowItWorks />
                <StoryCard />

                <Corporate />
            </main>

            <Footer />
        </div>
    )
}

export default App
