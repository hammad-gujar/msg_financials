import type { Transition, Variants } from 'framer-motion'

export const EASE_OUT    = [0.0, 0.0, 0.2, 1.0] as const
export const EASE_IN_OUT = [0.4, 0.0, 0.2, 1.0] as const
export const EASE_SPRING = [0.34, 1.56, 0.64, 1.0] as const
export const EASE_REVEAL = [0.77, 0, 0.175, 1] as const

export const TRANSITION_FAST: Transition = { duration: 0.15, ease: EASE_OUT }
export const TRANSITION_BASE: Transition = { duration: 0.35, ease: EASE_IN_OUT }
export const TRANSITION_SLOW: Transition = { duration: 0.6,  ease: EASE_IN_OUT }
export const TRANSITION_SPRING: Transition = { duration: 0.5, ease: EASE_SPRING }

export const FADE_UP: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: TRANSITION_SLOW },
}

export const FADE_IN: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: TRANSITION_BASE },
}

export const STAGGER_CONTAINER: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export const STAGGER_ITEM: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: TRANSITION_SLOW },
}

export const PAGE_TRANSITION: Variants = {
  initial:  { opacity: 0, y: 10 },
  animate:  { opacity: 1, y: 0, transition: TRANSITION_BASE },
  exit:     { opacity: 0, y: -10, transition: TRANSITION_FAST },
}

export const WORD_REVEAL_CONTAINER: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07 } },
}

export const WORD_REVEAL_ITEM: Variants = {
  hidden:  { y: '100%' },
  visible: {
    y: '0%',
    transition: { duration: 0.7, ease: EASE_REVEAL },
  },
}

export const ACCORDION_CONTENT: Variants = {
  hidden:  { height: 0, opacity: 0 },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: { height: TRANSITION_BASE, opacity: { delay: 0.1, ...TRANSITION_BASE } },
  },
}
