import { useEffect, useState } from 'react'
import Seo from '../components/Seo.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [leadData, setLeadData] = useState(null)
  const [prefilled, setPrefilled] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  useEffect(() => {
    try {
      const raw = localStorage.getItem('afc_lead')
      if (raw) setLeadData(JSON.parse(raw))
    } catch {}
  }, [])

  useEffect(() => {
    if (!leadData) return
    if (!form.name && !form.email && !form.message) {
      const lines = []
      if (leadData.interest) lines.push(`Interest: ${leadData.interest}`)
      if (leadData.notes) lines.push(`Notes: ${leadData.notes}`)
      const msg = lines.join('\n') || 'I would like to learn more.'
      setForm((f) => ({ ...f, name: leadData.name || f.name, email: leadData.email || f.email, message: msg }))
      setPrefilled(true)
    }
  }, [leadData])

  const prefillFromChat = () => {
    if (!leadData) return
    const lines = []
    if (leadData.interest) lines.push(`Interest: ${leadData.interest}`)
    if (leadData.notes) lines.push(`Notes: ${leadData.notes}`)
    const msg = lines.join('\n') || 'I would like to learn more.'
    setForm((f) => ({ ...f, name: leadData.name || f.name, email: leadData.email || f.email, message: msg }))
    setPrefilled(true)
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email is required'
    if (!form.message.trim()) e.message = 'Please enter a message'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section className="max-w-5xl mx-auto container-px py-12 grid lg:grid-cols-2 gap-10">
      <Seo
        title="Contact Al-Falah Capital"
        description="Get in touch with Al-Falah Capital for Shariah-compliant investment services, sukuk income, and advisory."
        path="/contact"
        type="website"
        image="/favicon.svg"
      />
      <div>
        <h1 className="text-3xl">Contact Us</h1>
        <p className="mt-3 text-slate-600">Send us a message and we will get back to you within one business day.</p>
        {leadData && !submitted && !prefilled && (
          <div className="mt-4 rounded-lg bg-amber-50 text-amber-900 px-3 py-2 text-sm flex items-center justify-between">
            <span>Lead details available from chat. Prefill the form?</span>
            <button onClick={prefillFromChat} className="rounded bg-amber-600 text-white px-3 py-1 text-xs">Prefill</button>
          </div>
        )}
        <form onSubmit={onSubmit} className="mt-6 card p-6 space-y-4">
          {prefilled && (
            <div className="rounded-lg bg-green-50 text-green-800 px-3 py-2 text-sm">Prefilled from chat</div>
          )}
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input name="name" value={form.name} onChange={onChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input name="email" type="email" value={form.email} onChange={onChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Phone (optional)</label>
            <input name="phone" value={form.phone} onChange={onChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
          </div>
          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea name="message" rows="4" value={form.message} onChange={onChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
          </div>
          <button type="submit" className="w-full rounded-lg bg-primary text-white px-4 py-2 text-sm font-medium">Send message</button>
          {submitted && (
            <div className="rounded-lg bg-green-50 text-green-800 px-3 py-2 text-sm">Thank you. Your message has been sent.</div>
          )}
        </form>
      </div>
      <aside className="card p-6 h-fit">
        <h2 className="text-xl">Office</h2>
        <p className="mt-2 text-sm text-slate-600">Al-Falah Capital<br/>123 Amanah Street<br/>Suite 100<br/>Your City, Country</p>
        <h3 className="mt-6 text-sm font-semibold">Email</h3>
        <p className="text-sm text-slate-600">support@alfalah.example</p>
        <h3 className="mt-4 text-sm font-semibold">Phone</h3>
        <p className="text-sm text-slate-600">+1 (555) 010-1234</p>
      </aside>
    </section>
  )
}
