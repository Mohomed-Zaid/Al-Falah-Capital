import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

export default function Chatbot() {
  const { chat, typing, suggestions, sendMessage, clearChat, rate, getExportText } = useApp()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const endRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [chat, open])

  const onSend = () => {
    if (!input.trim()) return
    sendMessage(input)
    setInput('')
  }

  const onSuggest = (s) => {
    const v = (s || '').toLowerCase()
    if (v.includes('contact')) { setOpen(false); navigate('/contact'); return }
    if (v.includes('services')) { setOpen(false); navigate('/services'); return }
    if (v.includes('export')) { onExport(); return }
    if (v.includes('start product finder')) { sendMessage('/advisor'); return }
    if (v.includes('share my details')) { sendMessage('/lead'); return }
    if (v.includes('rephrase')) { sendMessage('help'); return }
    sendMessage(s)
  }

  const onExport = () => {
    try {
      const txt = getExportText()
      const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'alfalah-chat.txt'
      a.click()
      URL.revokeObjectURL(url)
    } catch {}
  }

  return (
    <div className="fixed right-4 bottom-4 z-50">
      {open && (
        <div className="mb-3 w-[92vw] max-w-sm card overflow-hidden">
          <div className="bg-primary text-white px-3 py-2 flex items-center justify-between gap-2">
            <div className="font-medium">Ask Al-Falah</div>
            <div className="flex items-center gap-2">
              <button onClick={clearChat} className="text-white/90 text-xs underline">Clear</button>
              <button onClick={onExport} className="text-white/90 text-xs underline">Export</button>
              <button onClick={() => setOpen(false)} className="text-white/90">✕</button>
            </div>
          </div>
          <div className="p-4 h-80 overflow-y-auto space-y-3 bg-white">
            {chat.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.sender === 'bot' ? 'bg-slate-100 text-slate-800' : 'bg-primary text-white ml-auto'}`}>
                <div>{m.text}</div>
                {m.links?.length ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((l) => (
                      <button key={l.to} onClick={() => navigate(l.to)} className="text-xs px-2 py-1 rounded-full bg-white/70 text-slate-700 ring-1 ring-slate-200">
                        {l.label}
                      </button>
                    ))}
                  </div>
                ) : null}
                {m.sender === 'bot' ? (
                  <div className="mt-2 flex items-center gap-1 text-xs">
                    <button onClick={() => rate(m.ts, 'up')} className={`px-2 py-0.5 rounded ${m.feedback === 'up' ? 'bg-green-100 text-green-700' : 'bg-white/70 text-slate-600 ring-1 ring-slate-200'}`}>👍</button>
                    <button onClick={() => rate(m.ts, 'down')} className={`px-2 py-0.5 rounded ${m.feedback === 'down' ? 'bg-red-100 text-red-700' : 'bg-white/70 text-slate-600 ring-1 ring-slate-200'}`}>👎</button>
                  </div>
                ) : null}
              </div>
            ))}
            {typing && (
              <div className="max-w-[60%] rounded-2xl px-3 py-2 text-sm bg-slate-100 text-slate-800">
                Typing...
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="px-3 pb-2 bg-white">
            {suggestions?.length ? (
              <div className="flex flex-wrap gap-2">
                {suggestions.slice(0, 6).map((s) => (
                  <button key={s} onClick={() => onSuggest(s)} className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-700">
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSend()}
              placeholder="Type your question..."
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button onClick={onSend} className="rounded-lg bg-primary text-white px-3 py-2 text-sm">Send</button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="h-12 w-12 rounded-full bg-primary text-white shadow-soft flex items-center justify-center"
        aria-label="Open chatbot"
      >💬</button>
    </div>
  )
}
