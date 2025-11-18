'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Zap, 
  Eye, 
  Activity, 
  TrendingUp, 
  Shield,
  ArrowRight,
  PlayCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { Poppins } from 'next/font/google'

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
})

const visualFeatures = [
  {
    icon: Eye,
    title: '3D Digital Twin',
    description: 'Interactive high-fidelity model.',
    bgColor: 'bg-brand-purple/20',
    borderColor: 'border-brand-purple/50',
  },
  {
    icon: Activity,
    title: 'Fault Simulation',
    description: 'Visualize complex scenarios.',
    bgColor: 'bg-brand-pink/20',
    borderColor: 'border-brand-pink/50',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Analytics',
    description: 'AI-driven asset health insights.',
    bgColor: 'bg-brand-cyan/20',
    borderColor: 'border-brand-cyan/50',
  },
  {
    icon: Shield,
    title: 'Security Monitoring',
    description: 'Real-time threat detection.',
    bgColor: 'bg-yellow-400/20',
    borderColor: 'border-yellow-400/50',
  },
];

const exploreItems = [
  {
    title: '400kV Transformer',
    author: 'Asset #T-401',
    value: '98.7 ETH',
    image: '/images/transformer-card.png' // Placeholder
  },
  {
    title: 'SF6 Circuit Breaker',
    author: 'Asset #CB-212',
    value: '12.1 ETH',
    image: '/images/breaker-card.png' // Placeholder
  },
  {
    title: 'SCADA Control Panel',
    author: 'System #SC-01',
    value: '45.3 ETH',
    image: '/images/scada-card.png' // Placeholder
  }
]

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(1);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? visualFeatures.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === visualFeatures.length - 1 ? 0 : prev + 1));
  };

  return (
    <main className={`${poppins.className} relative min-h-screen overflow-x-hidden bg-dark-bg text-white`}>
      <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#3b235a_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="pointer-events-none absolute inset-0 -z-0 aurora-bg" />

      {/* Navigation */}
      <nav className="relative z-20">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Zap className="w-8 h-8 text-brand-purple text-glow" />
              <span className="text-2xl font-bold tracking-wider">
                INDRA
              </span>
            </Link>
            <div className="hidden md:flex items-center space-x-8 font-medium">
              <Link href="/digital-twin" className="hover:text-brand-purple transition-colors">Digital Twin</Link>
              <Link href="/dashboard" className="hover:text-brand-purple transition-colors">Dashboard</Link>
              <Link href="/detailed-model" className="hover:text-brand-purple transition-colors">3D Model</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="hover:bg-brand-purple/10 hover:text-white">Sign In</Button>
              <Button className="glow-button rounded-full px-6">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            AI-Powered Digital Twin
            <br />
            <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan bg-clip-text text-transparent">
              For Your Power Grid
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300">
            Harnessing real-time data, predictive analytics, and immersive 3D visualization to revolutionize electrical grid management.
          </p>
        </motion.div>

        {/* Interactive Visual Carousel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-16 h-64 flex items-center justify-center"
        >
          {visualFeatures.map((feature, index) => {
            const offset = (index - currentIndex + visualFeatures.length) % visualFeatures.length;
            let scale = 0.6;
            let zIndex = 0;
            let opacity = 0.4;
            let x = (offset - 1.5) * 200;

            if (offset === 1) { // Center item
              scale = 1;
              zIndex = 3;
              opacity = 1;
              x = 0;
            } else if (offset === 0 || offset === 2) { // Side items
              scale = 0.8;
              zIndex = 2;
              opacity = 0.7;
              x = (offset === 0 ? -1 : 1) * 250;
            } else { // Hidden items
              scale = 0.6;
              zIndex = 1;
              opacity = 0;
              x = (offset < 2 ? -1 : 1) * 400;
            }

            return (
              <motion.div
                key={index}
                className={`absolute w-64 h-40 rounded-2xl p-6 flex flex-col items-center justify-center text-center ${feature.bgColor} border ${feature.borderColor}`}
                animate={{ scale, x, zIndex, opacity }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <feature.icon className="w-10 h-10 mb-2" />
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="text-sm text-gray-300">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
        
        <div className="relative z-10 mt-8 flex justify-center items-center space-x-8">
          <Button onClick={handlePrev} variant="outline" size="icon" className="rounded-full bg-card/60 backdrop-blur-sm border-glass-border hover:bg-brand-purple/20">
            <ChevronLeft />
          </Button>
          <div className="flex items-center space-x-2">
            {visualFeatures.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full transition-all ${currentIndex === i ? 'bg-brand-purple scale-125' : 'bg-gray-600'}`} />
            ))}
          </div>
          <Button onClick={handleNext} variant="outline" size="icon" className="rounded-full bg-card/60 backdrop-blur-sm border-glass-border hover:bg-brand-purple/20">
            <ChevronRight />
          </Button>
        </div>
      </section>

      {/* Explore Section */}
      <section className="relative z-10 container mx-auto px-6 py-24">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-12"
        >
          Explore The Grid
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {exploreItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass-card overflow-hidden group transition-all duration-300 hover:border-brand-purple hover:shadow-2xl hover:shadow-brand-purple/20">
                <CardContent className="p-4">
                  <div className="aspect-square rounded-lg overflow-hidden mb-4">
                    {/* Placeholder for image */}
                    <div className="w-full h-full bg-card group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-xs text-gray-400">{item.author}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-brand-cyan">{item.value}</p>
                    <Button size="sm" className="bg-brand-purple/80 hover:bg-brand-purple rounded-full px-6">
                      Inspect
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-glass-border mt-24">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Zap className="w-6 h-6 text-brand-purple" />
              <span className="font-semibold">INDRA</span>
              <span className="text-sm text-gray-500">© 2025 HackQuest</span>
            </div>
            <div className="text-sm text-gray-500">
              Smart India Hackathon 2025 - SIH25191
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
