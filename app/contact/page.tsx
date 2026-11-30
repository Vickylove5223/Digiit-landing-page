import { withBase } from '@/lib/paths'
import { pageMeta } from '@/lib/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

export const metadata = pageMeta({
  title: 'Contact Us: Partner with Digiit or Get Support',
  description:
    'Contact Digiit by FundiT Finance. Talk to our partnerships team, book a 15-minute demo, or get employee support from our Victoria Island, Lagos office.',
  path: '/contact',
  ogTitle: 'Contact Us | Digiit by FundiT',
  ogDescription:
    'We are here to help your team thrive. Reach out to our Victoria Island, Lagos office.',
})

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=FUNDiT+Finance+Company+Limited%2C+6+Babatunde+Jose+Street%2C+Victoria+Island%2C+Lagos'

const Arrow = () => (
  <svg className="ct-channel-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="top" className="contact-harmony-page ct-page">
        <section className="contact-harmony-hero ct-hero">
          <div className="wrap">
            <h1 className="contact-harmony-title">Let&rsquo;s talk about your team</h1>
            <p className="contact-harmony-sub">
              Book a demo, partner with us, or get help with your loan. We respond within 24 hours.
            </p>
          </div>
        </section>

        <section className="ct-body">
          <div className="wrap">
            <div className="ct-shell">
              {/* Direct channels */}
              <aside className="ct-direct" aria-labelledby="ct-direct-title">
                <h2 id="ct-direct-title">Reach us directly</h2>
                <p>Monday to Friday, 8:00 am to 5:00 pm. Closed on weekends.</p>

                <ul className="ct-channels">
                  <li>
                    <a className="ct-channel" href="https://wa.me/2347086429380?text=Hello%20Digiit%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noopener noreferrer">
                      <span className="ct-channel-ico ct-ico-wa">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" stroke="#27398a" strokeWidth="1.8" strokeLinejoin="round" /><path d="M9 8.6c.2-.4.5-.5.8-.5h.4c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.4.5c.5 1 1.4 1.9 2.4 2.4l.5-.4c.2-.1.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.4c0 .3-.2.6-.5.8-.5.3-1.2.4-1.9.2a7.6 7.6 0 0 1-4.6-4.6c-.2-.7-.1-1.4.2-1.9z" fill="#ef3932" /></svg>
                      </span>
                      <span className="ct-channel-text"><small>WhatsApp</small><strong>Chat with us</strong></span>
                      <Arrow />
                    </a>
                  </li>
                  <li>
                    <a className="ct-channel" href="tel:+2347086429380">
                      <span className="ct-channel-ico ct-ico-call">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 16.4v2.7a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-7.8-2.8 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3 4.9 1.8 1.8 0 0 1 4.8 3h2.7a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.7.6 2.5a1.8 1.8 0 0 1-.4 1.9L8.3 10a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.5 2.5.6a1.8 1.8 0 0 1 1.5 1.8z" stroke="#27398a" strokeWidth="1.8" strokeLinejoin="round" /><path d="M14.5 3.5a6.5 6.5 0 0 1 6 6M14.5 7a3 3 0 0 1 2.5 2.5" stroke="#ef3932" strokeWidth="1.8" strokeLinecap="round" /></svg>
                      </span>
                      <span className="ct-channel-text"><small>Call</small><strong>0708 642 9380</strong></span>
                      <Arrow />
                    </a>
                  </li>
                  <li>
                    <a className="ct-channel" href="mailto:support@digiit.com.ng">
                      <span className="ct-channel-ico ct-ico-mail">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="3" stroke="#27398a" strokeWidth="1.8" /><path d="M3.5 7.5l8.5 6 8.5-6" stroke="#ef3932" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                      <span className="ct-channel-text"><small>Email</small><strong>support@digiit.com.ng</strong></span>
                      <Arrow />
                    </a>
                  </li>
                  <li>
                    <a className="ct-channel" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                      <span className="ct-channel-ico ct-ico-visit">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 6.2-8 12-8 12s-8-5.8-8-12a8 8 0 0 1 16 0z" stroke="#27398a" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="12" cy="10" r="3" fill="#ef3932" /></svg>
                      </span>
                      <span className="ct-channel-text"><small>Visit</small><strong>6, Babatunde Jose Street, Victoria Island</strong></span>
                      <Arrow />
                    </a>
                  </li>
                </ul>

                <figure className="ct-photo">
                  <img src={withBase('/images/faq-support.webp')} alt="A member of the Digiit support team" width={574} height={856} loading="lazy" decoding="async" />
                </figure>
              </aside>

              {/* Message form */}
              <div className="ct-form-wrap" id="message">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <section className="ct-map-section">
          <div className="wrap">
            <div className="ct-map">
              <iframe
                title="Map showing FundiT Finance Limited, Victoria Island, Lagos"
                src="https://maps.google.com/maps?q=FUNDiT+Finance+Company+Limited,+6+Babatunde+Jose+Street,+Victoria+Island,+Lagos,+Nigeria&t=&z=16&ie=UTF8&output=embed"
                width="100%"
                height="460"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
