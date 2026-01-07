import Button from '../components/Button.jsx'
import Seo from '../components/Seo.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Services() {
  const { services } = useApp()
  const serviceImage = (title) => {
    if (/screen|compliance/i.test(title)) return '/images-blog/Shariah.png'
    if (/sukuk|income/i.test(title)) return '/images/Sukuk and Islamic income.png'
    if (/purification|zakat/i.test(title)) return '/images/Zakat donation.png'
    if (/waqf|legacy/i.test(title)) return '/images/Waqf & legacy.png'
    if (/equity|portfolio/i.test(title)) return '/images/people collaborating.png'
    return '/images/people collaborating.png'
  }
  return (
    <section className="max-w-7xl mx-auto container-px py-12">
      <Seo
        title="Shariah-Compliant Investment Services | Al-Falah Capital"
        description="Equity portfolios, sukuk income, screening, purification, and advisory services aligned with Islamic principles."
        path="/services"
        type="website"
        image="/favicon.svg"
      />
      <h1 className="text-3xl">Services</h1>
      <p className="mt-3 text-slate-600 max-w-prose">Solutions designed for values-driven investors seeking halal growth, income, and advisory support.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.id} className="card p-6 flex flex-col">
            <div className="text-xs text-slate-500">{s.category}</div>
            <img
              src={serviceImage(s.title)}
              alt={`${s.title} – illustration`}
              loading="lazy"
              decoding="async"
              className="mt-2 w-full aspect-[4/3] object-cover rounded-lg"
            />
            <h2 className="mt-3 text-lg">{s.title}</h2>
            <p className="mt-2 text-sm text-slate-600 flex-1">{s.description}</p>
            <ul className="mt-4 space-y-1 text-sm text-slate-700 list-disc list-inside">
              {s.features.map((f) => (<li key={f}>{f}</li>))}
            </ul>
            <div className="mt-5">
              <Button to="/contact">Request details</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
