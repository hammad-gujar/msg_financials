'use client'

import { useEffect, useCallback } from 'react'
import type { IframeMessage, IframeMessageType } from '@/types/trading'

type MessageHandler = (message: IframeMessage) => void

export function useIframeMessage(
  handler:      MessageHandler,
  allowedTypes?: IframeMessageType[],
): void {
  const stableHandler = useCallback((event: MessageEvent) => {
    let data: IframeMessage

    try {
      data = typeof event.data === 'string'
        ? (JSON.parse(event.data) as IframeMessage)
        : (event.data as IframeMessage)
    } catch {
      return
    }

    if (!data || typeof data.type !== 'string') return
    if (allowedTypes && !allowedTypes.includes(data.type)) return

    handler(data)
  }, [handler, allowedTypes])

  useEffect(() => {
    window.addEventListener('message', stableHandler)
    return () => window.removeEventListener('message', stableHandler)
  }, [stableHandler])
}
