'use client'

import { useEffect, useRef } from 'react'

export function Cursor(): React.JSX.Element | null {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef  = useRef<HTMLDivElement>(null)
  const posRef  = useRef({ x: 0, y: 0 })
  const curRef  = useRef({ x: 0, y: 0 })
  const rafRef  = useRef<number>(0)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return

    document.body.classList.add('custom-cursor')

    function onMove(e: MouseEvent): void {
      posRef.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
      }
    }

    function onEnterLink(): void {
      ringRef.current?.classList.add('is-hovering')
    }
    function onLeaveLink(): void {
      ringRef.current?.classList.remove('is-hovering')
    }

    function loop(): void {
      const lerp = 0.1
      curRef.current.x += (posRef.current.x - curRef.current.x) * lerp
      curRef.current.y += (posRef.current.y - curRef.current.y) * lerp

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${curRef.current.x}px, ${curRef.current.y}px) translate(-50%, -50%)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    document.addEventListener('mousemove', onMove)

    const interactables = document.querySelectorAll('a, button, [role="button"]')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnterLink)
      el.addEventListener('mouseleave', onLeaveLink)
    })

    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, [role="button"]').forEach(el => {
        el.addEventListener('mouseenter', onEnterLink)
        el.addEventListener('mouseleave', onLeaveLink)
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(rafRef.current)
      document.removeEventListener('mousemove', onMove)
      document.body.classList.remove('custom-cursor')
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
    </>
  )
}
