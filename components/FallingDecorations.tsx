'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface FallingItem {
  id: number
  emoji: string
  x: number
  duration: number
  delay: number
  scale: number
  rotation: number
}

const DECORATIONS = ['🎈', '🍬', '🍭', '🧁', '🎀', '🎁']

export function FallingDecorations() {
  const [items, setItems] = useState<FallingItem[]>([])

  useEffect(() => {
    // Initial spawn
    const initialItems = Array.from({ length: 5 }).map((_, i) => createItem(i))
    setItems(initialItems)

    const interval = setInterval(() => {
      setItems(prev => {
        // Keep strictly under 15 items to prevent lag
        if (prev.length > 15) {
          return prev.slice(1)
        }

        // Randomly decide whether to add new items (frequency control)
        // 30% chance to spawn 1-2 items every interval
        if (Math.random() > 0.7) {
          const count = Math.random() > 0.8 ? 2 : 1
          const newItems = Array.from({ length: count }).map((_, i) => createItem(Date.now() + i))
          return [...prev, ...newItems]
        }

        return prev
      })
    }, 2000) // Check every 2 seconds

    return () => clearInterval(interval)
  }, [])

  const createItem = (id: number): FallingItem => {
    return {
      id,
      emoji: DECORATIONS[Math.floor(Math.random() * DECORATIONS.length)],
      x: Math.random() * 100, // percentage
      duration: 10 + Math.random() * 10, // 10-20 seconds (Slow fall)
      delay: Math.random() * 2,
      scale: 0.3 + Math.random() * 0.5, // 0.3 - 0.8 scale
      rotation: Math.random() * 360,
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence mode='popLayout'>
        {items.map(item => (
          <motion.div
            key={item.id}
            initial={{
              y: -100,
              x: `${item.x}vw`,
              opacity: 0,
              rotate: 0,
              scale: item.scale
            }}
            animate={{
              y: '105vh',
              opacity: [0, 1, 1, 0],
              rotate: item.rotation
            }}
            transition={{
              duration: item.duration,
              ease: "linear",
              delay: item.delay,
            }}
            onAnimationComplete={() => {
              setItems(prev => prev.filter(i => i.id !== item.id))
            }}
            className="absolute top-0 left-0 text-4xl select-none"
            style={{ willChange: 'transform' }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
