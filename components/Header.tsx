'use client'
import { withBase } from '@/lib/paths'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  const close = () => {
    setOpen(false)
  }

  return (
    <header className="top">
      <div className="wrap nav">
        <a className="logo" href={withBase('/')} aria-label="Digiit by FundiT, home">
          <img src={withBase('/brand/digiit-logo-colour.svg')} alt="Digiit by FundiT" width={79} height={36} />
        </a>
        <ul id="menu" className={open ? 'open' : undefined}>
          <li><a href={withBase('/')} onClick={close}>Home</a></li>
          <li><a href={withBase('/about')} onClick={close}>About us</a></li>
          <li><a href={withBase('/contact')} onClick={close}>Contact us</a></li>
          <li><a href={withBase('/blog')} onClick={close}>Our Blog</a></li>
        </ul>
        <a className="btn" href={withBase('/apply')}>Apply now</a>
        <button
          className="menu-btn"
          id="menuBtn"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 6h16M3 11h16M3 16h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}
