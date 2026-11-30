'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export interface SuccessModalDetail {
  label: string
  value: string | number | React.ReactNode
}

export interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: React.ReactNode
  badgeText?: string
  details?: SuccessModalDetail[]
  notice?: React.ReactNode
  whatsappUrl?: string
  whatsappText?: string
  phoneHref?: string
  phoneText?: string
  secondaryText?: string
  onSecondaryAction?: () => void
}

export default function SuccessModal({
  isOpen,
  onClose,
  title,
  subtitle,
  badgeText = 'Submission Received',
  details = [],
  notice,
  whatsappUrl,
  whatsappText = 'Chat with Support on WhatsApp',
  phoneHref = 'tel:07086429380',
  phoneText = 'Call 07086429380',
  secondaryText = 'Done',
  onSecondaryAction,
}: SuccessModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Lock scroll & handle ESC key when open
  useEffect(() => {
    if (!isOpen) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen || !mounted) return null

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  function handleSecondaryClick() {
    if (onSecondaryAction) {
      onSecondaryAction()
    } else {
      onClose()
    }
  }

  // Submitted values are intentionally not echoed back in the confirmation, and the
  // dialog closes with the corner button, a click outside it, or the Esc key.
  void details
  void handleSecondaryClick
  void whatsappUrl
  void whatsappText

  return createPortal(
    <div
      className="sm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      onClick={handleBackdropClick}
    >
      <div className="sm-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} className="sm-close" aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>

        <div className="sm-icon" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
        </div>

        <h3 id="success-modal-title" className="sm-title">{title}</h3>
        {subtitle && <p className="sm-sub">{subtitle}</p>}


        {notice && <p className="sm-note">{notice}</p>}

      </div>
    </div>,
    document.body
  )
}
