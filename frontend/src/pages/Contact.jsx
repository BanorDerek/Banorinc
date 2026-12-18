import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { contact } from '../data.js'
import { PageHead } from '../components/Blocks.jsx'

const blank = { name: '', email: '', phone: '', company: '', subject: '', message: '' }

export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ ...blank, subject: params.get('subject') || '' })
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    try {
      const res = await fetch('https://www.banorinc.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setStatus({ ok: true, text: data.message || 'Message sent. We’ll reply within one business day.' })
        setForm(blank)
      } else {
        setStatus({ ok: false, text: data.error || `The message didn’t send. Email us at ${contact.email} instead.` })
      }
    } catch {
      setStatus({ ok: false, text: `The message didn’t send because the connection failed. Try again, or email ${contact.email}.` })
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHead
        crumbs={[[null, 'Contact']]}
        title="Contact"
        lede="Send an RFQ, a partnership enquiry or a question about one of our products. We reply within one business day."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap contact">
          <div>
            <h2 className="display" style={{ fontSize: 'var(--t-xl)' }}>Lagos office</h2>
            <dl>
              <div><dt>Address</dt><dd>{contact.address}</dd></div>
              <div><dt>Phone</dt><dd>{contact.phones.map(([n, h], i) => <span key={h}>{i > 0 && <br />}<a href={h}>{n}</a></span>)}</dd></div>
              <div><dt>Email</dt><dd><a href={contact.emailHref}>{contact.email}</a></dd></div>
              <div><dt>Hours</dt><dd>{contact.hours}</dd></div>
            </dl>
          </div>

          <form className="form" onSubmit={submit}>
            <div className="form__row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" autoComplete="name" required value={form.name} onChange={change} />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label htmlFor="phone">Phone <small>(optional)</small></label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={change} />
              </div>
              <div className="field">
                <label htmlFor="company">Company <small>(optional)</small></label>
                <input id="company" name="company" autoComplete="organization" value={form.company} onChange={change} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" required value={form.subject} onChange={change} placeholder="For example: Request for Quote" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" required value={form.message} onChange={change}
                placeholder="For an RFQ, include part numbers, quantities, specifications and the delivery location." />
            </div>
            <button type="submit" className="btn btn--solid" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
            {status && (
              <p role="status" className={`form__status ${status.ok ? 'form__status--ok' : 'form__status--error'}`}>{status.text}</p>
            )}
          </form>
        </div>
        <div className="wrap">
          <div className="map">
            <iframe title="Map of the Banorinc office in Lekki, Lagos" loading="lazy"
              src="https://www.google.com/maps?q=Plot+10CC+Bosun+Adekoya+Street,+Lekki,+Lagos,+Nigeria&output=embed" />
          </div>
        </div>
      </section>
    </>
  )
}
