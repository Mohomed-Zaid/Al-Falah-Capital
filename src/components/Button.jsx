import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-primary text-white hover:opacity-95',
  secondary: 'bg-slate-900 text-white hover:bg-slate-800',
  ghost: 'bg-transparent text-slate-900 hover:bg-slate-100',
}

export default function Button({ to, children, variant = 'primary', className = '', ...props }) {
  const cls = `inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium shadow-soft ring-1 ring-slate-950/5 transition ${
    variants[variant] || variants.primary
  } ${className}`
  if (to) return (
    <Link to={to} className={cls} {...props}>
      {children}
    </Link>
  )
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
