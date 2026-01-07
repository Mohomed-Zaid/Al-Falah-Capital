import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Button from '../components/Button.jsx'
import BlogCard from '../components/BlogCard.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Home() {
  const { posts, services } = useApp()
  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Al-Falah Capital',
    url: origin + '/',
    logo: origin + '/favicon.svg',
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: 'support@alfalah.example' }],
  }
  const serviceImage = (title) => {
    if (/equity/i.test(title)) return '/images/people collaborating.png'
    if (/sukuk|income/i.test(title)) return '/images/Sukuk and Islamic income.png'
    if (/screen|compliance/i.test(title)) return '/images-blog/Shariah.png'
    if (/purification|zakat/i.test(title)) return '/images/Zakat donation.png'
    if (/waqf|legacy/i.test(title)) return '/images/Waqf & legacy.png'
    return '/images/people collaborating.png'
  }
  return (
    <div>
      <Seo
        title="Al-Falah Capital – Shariah-Compliant Investing"
        description="Ethical, Shariah-compliant investment solutions: equity portfolios, sukuk income, screening, purification, and advisory."
        path="/"
        type="website"
        image="/images/Hero banner.png"
        jsonLd={orgLd}
      />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-emerald-50 to-amber-50" />
        <div className="relative max-w-7xl mx-auto container-px py-20 sm:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl leading-tight">Invest with integrity. Grow with confidence.</h1>
            <p className="mt-4 text-slate-600 max-w-prose">Shariah-compliant portfolios, sukuk income, and ethical advisory backed by rigorous screening and governance.</p>
            <div className="mt-8 flex items-center gap-3">
              <Button to="/services">Explore Services</Button>
              <Button to="/contact" variant="ghost">Get in Touch</Button>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 text-center">
              <div className="card p-4"><dt className="text-xl font-semibold">100%</dt><dd className="text-xs text-slate-500">Shariah-aligned</dd></div>
              <div className="card p-4"><dt className="text-xl font-semibold">Advisory</dt><dd className="text-xs text-slate-500">Scholarly oversight</dd></div>
              <div className="card p-4"><dt className="text-xl font-semibold">Transparent</dt><dd className="text-xs text-slate-500">Clear fees</dd></div>
            </dl>
          </div>
          <div className="hidden lg:block">
            <div className="card p-3">
              <img
                src="/images/Hero banner.png"
                alt="Advisor reviewing a Shariah-compliant investment dashboard"
                loading="eager"
                decoding="async"
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
              <p className="mt-3 px-3 pb-2 text-sm text-slate-600">Shariah governance and ethical screening at the core of every portfolio.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto container-px py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl">Featured Services</h2>
          <Link to="/services" className="text-sm text-primary">View all</Link>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0,3).map((s) => (
            <div key={s.id} className="card p-6">
              <img
                src={serviceImage(s.title)}
                alt={`${s.title} – illustration`}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
              <h3 className="text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.description}</p>
              <ul className="mt-4 space-y-1 text-sm text-slate-700 list-disc list-inside">
                {s.features.slice(0,3).map((f) => (<li key={f}>{f}</li>))}
              </ul>
              <div className="mt-5">
                <Button to="/services" variant="secondary">Learn more</Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto container-px py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl">Latest Articles</h2>
          <Link to="/blog" className="text-sm text-primary">View all</Link>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0,3).map((p) => <BlogCard key={p.id} post={p} />)}
        </div>
      </section>
    </div>
  )
}
