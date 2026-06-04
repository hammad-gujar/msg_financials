'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from '@/components/Icon'

interface ConfirmDialogProps {
  onConfirm:  () => Promise<void> | void
  label?:     string
  className?: string
}

export function ConfirmDialog({ onConfirm, label = 'Delete' }: ConfirmDialogProps): React.JSX.Element {
  const [state, setState] = useState<'idle' | 'confirming' | 'deleting'>('idle')

  async function handleConfirm() {
    setState('deleting')
    try {
      await onConfirm()
    } finally {
      setState('idle')
    }
  }

  return (
    <AnimatePresence mode="wait">
      {state === 'idle' && (
        <motion.button
          key="idle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          onClick={() => setState('confirming')}
          aria-label={label}
          style={{
            display:    'inline-flex',
            alignItems: 'center',
            gap:        '4px',
            background: 'none',
            border:     'none',
            cursor:     'pointer',
            color:      'var(--color-text-faint)',
            padding:    '4px',
            transition: 'color 150ms ease',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-loss)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text-faint)' }}
        >
          <Icon name="delete" size={14} />
        </motion.button>
      )}

      {state === 'confirming' && (
        <motion.span
          key="confirming"
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '12px',
              color:      'var(--color-text-faint)',
            }}
          >
            Delete?
          </span>
          <button
            onClick={handleConfirm}
            style={{
              fontFamily:     'var(--font-body)',
              fontSize:       '12px',
              color:          'var(--color-loss)',
              background:     'none',
              border:         'none',
              cursor:         'pointer',
              textDecoration: 'underline',
              padding:        0,
            }}
          >
            Yes
          </button>
          <button
            onClick={() => setState('idle')}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '12px',
              color:      'var(--color-text-faint)',
              background: 'none',
              border:     'none',
              cursor:     'pointer',
              padding:    0,
              transition: 'color 150ms ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--color-text-faint)' }}
          >
            Cancel
          </button>
        </motion.span>
      )}

      {state === 'deleting' && (
        <motion.span
          key="deleting"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          style={{
            display:    'inline-flex',
            alignItems: 'center',
            gap:        '6px',
            fontFamily: 'var(--font-body)',
            fontSize:   '12px',
            color:      'var(--color-text-faint)',
          }}
        >
          <Icon name="refresh" size={12} className="animate-spin" />
          Deleting…
        </motion.span>
      )}
    </AnimatePresence>
  )
}
