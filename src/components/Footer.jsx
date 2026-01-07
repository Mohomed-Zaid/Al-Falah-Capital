import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto container-px py-12 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">ﺍ</span>
            <span>Al-Falah Capital</span>
          </div>
          <p className="mt-4 text-sm text-slate-600 max-w-prose">
            Ethical, Shariah-compliant investment solutions focused on trust, transparency, and performance with integrity.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-primary">Services</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>Email: support@alfalah.example</li>
            <li>Phone: +1 (555) 010-1234</li>
            <li>Hours: Mon–Fri, 9am–5pm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto container-px py-4 text-xs text-slate-500 flex items-center justify-between">
          <p>© {new Date().getFullYear()} Al-Falah Capital. All rights reserved.</p>
          <p>Capital at risk. Past performance is not indicative of future results.</p>
        </div>
      </div>
    </footer>
  )
}
