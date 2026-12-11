'use client'
import { IS_STATIC_PREVIEW, STATIC_PREVIEW_FORM_MESSAGE } from '@/lib/paths'

import { useState, useMemo, useEffect, useRef, type FormEvent } from 'react'
import { getWhatsAppUrl, WHATSAPP_RAW_PHONE } from '@/lib/whatsapp'
import SuccessModal, { type SuccessModalDetail } from '@/components/SuccessModal'

const TOPICS = [
  { id: 'demo', label: 'Get Started' },
  { id: 'partner', label: 'Partner with Digiit' },
  { id: 'support', label: 'Loan support' },
  { id: 'other', label: 'Something else' },
] as const

export default function ContactForm() {
  const [topic, setTopic] = useState<string>('demo')

  // Links such as "Get Started" arrive with ?topic=demo, pre-selecting the topic.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('topic')
    if (t && TOPICS.some(x => x.id === t)) setTopic(t)
  }, [])
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const errorRef = useRef<HTMLDivElement>(null)
  // Bring any error into view: it appears at the top of the form, away from the submit button.
  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [error])
  const [submittedData, setSubmittedData] = useState<{
    firstName: string
    lastName?: string
    email: string
    phone?: string
    company?: string
    message?: string
  } | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    e.stopPropagation()
    setError(null)
    setSubmitting(true)

    const form = e.currentTarget
    const data = new FormData(form)

    const firstName = (data.get('firstName') as string)?.trim() || ''
    const lastName = (data.get('lastName') as string)?.trim() || ''
    const email = (data.get('email') as string)?.trim() || ''
    const phone = (data.get('phone') as string)?.trim() || ''
    const company = (data.get('company') as string)?.trim() || ''
    const message = (data.get('message') as string)?.trim() || ''

    if (IS_STATIC_PREVIEW) {
      setError(STATIC_PREVIEW_FORM_MESSAGE)
      setSubmitting(false)
      return
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          company,
          message,
          topic: TOPICS.find(x => x.id === topic)?.label || '',
          website: (data.get('website') as string) || '',
        }),
      })

      const resData = await res.json()

      if (!res.ok) {
        throw new Error(resData.error || 'Failed to send your message. Please try again.')
      }

      setSubmittedData({ firstName, lastName, email, phone, company, message })
      form.reset()
      setShowModal(true)
    } catch (err: any) {
      setError(err?.message || 'Something went wrong while sending your message. Please try again or reach out on WhatsApp.')
    } finally {
      setSubmitting(false)
    }
  }

  function handleReset() {
    setSubmitted(false)
    setShowModal(false)
    setError(null)
    setSubmittedData(null)
  }

  const whatsappInquiryUrl = getWhatsAppUrl(
    submittedData
      ? `Hello Digiit, I just submitted an inquiry on your website from ${submittedData.firstName}${
          submittedData.lastName ? ` ${submittedData.lastName}` : ''
        } (${submittedData.email}).`
      : 'Hello Digiit, I would like to make an inquiry regarding your salary-backed loans.'
  )

  const modalDetails: SuccessModalDetail[] = useMemo(() => {
    if (!submittedData) return []
    const details: SuccessModalDetail[] = [
      {
        label: 'Sender',
        value: `${submittedData.firstName} ${submittedData.lastName || ''}`.trim(),
      },
      { label: 'Email Address', value: submittedData.email },
    ]
    if (submittedData.phone) {
      details.push({ label: 'Phone Number', value: submittedData.phone })
    }
    if (submittedData.company) {
      details.push({ label: 'Organization', value: submittedData.company })
    }
    details.push({ label: 'Status', value: 'Received & Logged' })
    return details
  }, [submittedData])

  return (
    <div className="contact-form-card">
      <h2 className="contact-form-title">Send us a message</h2>
      <p className="contact-form-intro">Tell us a little about what you need and the right person will get back to you.</p>

      {(
        <form className="contact-form" action="#" method="POST" onSubmit={handleSubmit}>
            {/* Honeypot: hidden from people, filled in by spam bots */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor="ct-website">Leave this field empty</label>
              <input id="ct-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
          {error && (
            <div ref={errorRef}
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                padding: '0.85rem 1rem',
                borderRadius: '10px',
                marginBottom: '1.25rem',
                fontSize: '0.9rem',
                lineHeight: 1.5,
              }}
              role="alert"
            >
              {error}
            </div>
          )}

          {/* Row 1: name */}
          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="c-first-name">First name</label>
              <input id="c-first-name" name="firstName" type="text" required autoComplete="given-name" placeholder="Babatunde" className="contact-input" disabled={submitting} />
            </div>
            <div className="contact-field">
              <label htmlFor="c-last-name">Last name</label>
              <input id="c-last-name" name="lastName" type="text" autoComplete="family-name" placeholder="Adeyemi" className="contact-input" disabled={submitting} />
            </div>
          </div>

          {/* Row 2: how to reach you */}
          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="name@company.ng" className="contact-input" disabled={submitting} />
            </div>
            <div className="contact-field">
              <label htmlFor="c-phone">Phone</label>
              <input id="c-phone" name="phone" type="tel" inputMode="tel" pattern="[\d\s+\-\(\)]{7,20}" title="Enter a valid phone number, for example 0803 123 4567" autoComplete="tel" placeholder="0803 123 4567" className="contact-input" disabled={submitting} />
            </div>
          </div>

          {/* Row 3: organisation and topic */}
          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="c-company">Company</label>
              <input id="c-company" name="company" type="text" autoComplete="organization" placeholder="Sterling Logistics Ltd" className="contact-input" disabled={submitting} />
            </div>
            <div className="contact-field">
              <label htmlFor="c-topic">How can we help?</label>
              <select
                id="c-topic"
                name="topic"
                className="contact-input contact-select ct-select"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                disabled={submitting}
              >
                {TOPICS.map(t => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 4: message */}
          <div className="contact-field">
            <label htmlFor="c-message">Message</label>
            <textarea id="c-message" name="message" required rows={5} placeholder="Tell us how we can help your team" className="contact-textarea" disabled={submitting} />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="contact-submit-btn"
            disabled={submitting}
            style={{ opacity: submitting ? 0.75 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }}
          >
            {submitting ? (
              <>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ animation: 'spin 1s linear infinite' }}
                >
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <span>Submit message</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </>
            )}
          </button>

          {/* Privacy Footnote */}
          <p className="contact-form-privacy-note">
            We respond within 24 hours.
          </p>
        </form>
      )}

      {/* Reusable Success Modal */}
      <SuccessModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Message sent"
        badgeText="Inquiry Received & Logged"
        subtitle="Thank you for getting in touch. The right person on our team will reply within 24 hours."
        details={modalDetails}
        whatsappUrl={whatsappInquiryUrl}
        whatsappText="Chat on WhatsApp"
        phoneHref={`tel:${WHATSAPP_RAW_PHONE}`}
        phoneText={`Call Desk: ${WHATSAPP_RAW_PHONE}`}
        secondaryText="Done"
        onSecondaryAction={() => setShowModal(false)}
      />
    </div>
  )
}
