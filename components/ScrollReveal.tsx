'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

type RevealStyle = 'rise' | 'left' | 'right' | 'soft' | 'drift'

const revealStates: Record<RevealStyle, { hidden: { opacity: number; y?: number; x?: number; scale?: number }; visible: { opacity: number; y?: number; x?: number; scale?: number } }> = {
  rise: { hidden: { opacity: 0, y: 34 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -36 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 36 }, visible: { opacity: 1, x: 0 } },
  soft: { hidden: { opacity: 0, scale: 0.97 }, visible: { opacity: 1, scale: 1 } },
  drift: { hidden: { opacity: 0, y: 22, scale: 0.99 }, visible: { opacity: 1, y: 0, scale: 1 } },
}

export function ScrollReveal({ children, style = 'rise', className }: { children: ReactNode; style?: RevealStyle; className?: string }) {
  const prefersReducedMotion = useReducedMotion()
  const states = revealStates[style]

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : states.hidden}
      whileInView={states.visible}
      viewport={{ once: true, amount: 0.16, margin: '0px 0px -48px 0px' }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
