import { useEffect } from 'react'

function setOrUpdateMeta(selector, attributes) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    Object.entries(attributes).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  } else {
    Object.entries(attributes).forEach(([k, v]) => el.setAttribute(k, v))
  }
}

function setOrUpdateLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    el.setAttribute('href', href)
    document.head.appendChild(el)
  } else {
    el.setAttribute('href', href)
  }
}

function setJsonLd(id, obj) {
  const existing = document.head.querySelector(`#${id}`)
  if (existing) existing.remove()
  if (!obj) return
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.id = id
  script.text = JSON.stringify(obj)
  document.head.appendChild(script)
}

export default function Seo({ title, description, path = '', type = 'website', image = '/favicon.svg', jsonLd }) {
  useEffect(() => {
    const origin = window.location.origin
    const url = path ? new URL(path, origin).toString() : window.location.href

    if (title) document.title = title
    if (description) setOrUpdateMeta('meta[name="description"]', { name: 'description', content: description })

    // Open Graph
    setOrUpdateMeta('meta[property="og:title"]', { property: 'og:title', content: title || '' })
    setOrUpdateMeta('meta[property="og:description"]', { property: 'og:description', content: description || '' })
    setOrUpdateMeta('meta[property="og:type"]', { property: 'og:type', content: type })
    setOrUpdateMeta('meta[property="og:url"]', { property: 'og:url', content: url })
    setOrUpdateMeta('meta[property="og:image"]', { property: 'og:image', content: image })

    // Twitter
    setOrUpdateMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    setOrUpdateMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title || '' })
    setOrUpdateMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description || '' })
    setOrUpdateMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })

    // Canonical
    setOrUpdateLink('canonical', url)

    // JSON-LD
    setJsonLd('seo-jsonld', jsonLd)
  }, [title, description, path, type, image, jsonLd])

  return null
}
