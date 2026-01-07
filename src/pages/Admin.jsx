import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import Seo from '../components/Seo.jsx'

function TextArea({ label, value, onChange, rows = 6 }) {
  return (
    <label className="block">
      <div className="text-sm font-medium">{label}</div>
      <textarea
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono"
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

function Section({ title, children, actions }) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg">{title}</h2>
        <div className="flex gap-2">{actions}</div>
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  )
}

export default function Admin() {
  const { kbFaq, kbSynonyms, updateFaq, updateSynonyms, resetKb } = useApp()
  const [faqText, setFaqText] = useState('')
  const [synText, setSynText] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    setFaqText(JSON.stringify(kbFaq, null, 2))
  }, [kbFaq])
  useEffect(() => {
    setSynText(JSON.stringify(kbSynonyms, null, 2))
  }, [kbSynonyms])

  const onSaveFaq = () => {
    try {
      const parsed = JSON.parse(faqText)
      if (!Array.isArray(parsed)) throw new Error('FAQ must be an array of {q, a}')
      updateFaq(parsed)
      setMsg('FAQ saved')
    } catch (e) {
      setMsg('Invalid FAQ JSON: ' + e.message)
    }
  }

  const onSaveSyn = () => {
    try {
      const parsed = JSON.parse(synText)
      if (typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Synonyms must be an object map')
      updateSynonyms(parsed)
      setMsg('Synonyms saved')
    } catch (e) {
      setMsg('Invalid Synonyms JSON: ' + e.message)
    }
  }

  const onExport = () => {
    try {
      const payload = { faq: JSON.parse(faqText), synonyms: JSON.parse(synText) }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'alfalah-kb-backup.json'
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setMsg('Cannot export: ' + e.message)
    }
  }

  const onImport = (file) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result)
        if (!Array.isArray(parsed.faq) || typeof parsed.synonyms !== 'object') throw new Error('Bad file structure')
        updateFaq(parsed.faq)
        updateSynonyms(parsed.synonyms)
        setMsg('Imported KB successfully')
      } catch (e) {
        setMsg('Import failed: ' + e.message)
      }
    }
    reader.readAsText(file)
  }

  return (
    <section className="max-w-5xl mx-auto container-px py-12 space-y-6">
      <Seo title="Content Admin | Al-Falah Capital" description="Offline content admin for FAQ and synonym management." path="/admin" />
      <h1 className="text-3xl">Content Admin</h1>
      <p className="text-slate-600">Edit chatbot FAQ and synonyms offline. Changes are saved to your browser storage.</p>
      {msg ? <div className="rounded-lg bg-emerald-50 text-emerald-800 px-3 py-2 text-sm">{msg}</div> : null}

      <Section
        title="FAQ (Editable)"
        actions={[
          <button key="reset" className="text-sm underline" onClick={() => { resetKb(); setMsg('KB reset to defaults') }}>Reset to defaults</button>,
          <label key="import" className="text-sm underline cursor-pointer">
            Import JSON<input type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files[0] && onImport(e.target.files[0])} />
          </label>,
          <button key="export" className="text-sm underline" onClick={onExport}>Export</button>,
          <button key="save" className="px-3 py-1 bg-primary text-white rounded" onClick={onSaveFaq}>Save</button>,
        ]}
      >
        <TextArea label="FAQ JSON (array of { q, a })" value={faqText} onChange={setFaqText} rows={14} />
      </Section>

      <Section
        title="Synonyms (Editable)"
        actions={[
          <button key="save" className="px-3 py-1 bg-primary text-white rounded" onClick={onSaveSyn}>Save</button>,
        ]}
      >
        <TextArea label="Synonyms JSON (object map of token->canonical)" value={synText} onChange={setSynText} rows={10} />
      </Section>

      <div className="text-sm text-slate-600">
        <p>Tips:</p>
        <ul className="list-disc list-inside">
          <li>Keep FAQ concise. The KB search uses token similarity; clearer questions improve matching.</li>
          <li>Use synonyms to map common words (e.g., bonds→sukuk, halal→shariah).</li>
          <li>You can export a backup and re-import later.</li>
        </ul>
      </div>
    </section>
  )
}
