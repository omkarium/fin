import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function toText(node) {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(toText).join('')
  if (typeof node === 'object' && node.props) return toText(node.props.children)
  return ''
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || 'section'
}

function extractToc(md) {
  const out = []
  const lines = md.split('\n')
  let inCode = false
  for (const line of lines) {
    if (/^\s*```/.test(line)) { inCode = !inCode; continue }
    if (inCode) continue
    const m = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/)
    if (m) {
      const text = m[2].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`~]/g, '').trim()
      out.push({ level: m[1].length, text, id: slugify(text) })
    }
  }
  return out
}

export default function MarkdownDoc({ doc }) {
  const toc = useMemo(() => extractToc(doc.file), [doc])
  const [active, setActive] = useState(toc[0]?.id || '')

  useEffect(() => {
    setActive(toc[0]?.id || '')
    const els = toc.map(t => document.getElementById(t.id)).filter(Boolean)
    if (!els.length || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [doc, toc])

  const components = useMemo(() => {
    const heading = (level) => ({ node, children, ...props }) => {
      const text = toText(children)
      const id = slugify(text)
      return level === 1
        ? <h1 {...props}>{children}</h1>
        : React.createElement('h' + level, { ...props, id }, children)
    }
    return {
      h1: heading(1), h2: heading(2), h3: heading(3), h4: heading(4),
      table: ({ node, children, ...props }) => (
        <div className="table-wrap"><table {...props}>{children}</table></div>
      ),
      a: ({ node, href, children, ...props }) => {
        const external = href && /^https?:\/\//i.test(href)
        return <a href={href} {...props} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
      }
    }
  }, [])

  // React is needed for createElement inside the heading closure
  return (
    <div className="doc-layout">
      <div>
        <Link className="back-link" to="/">← Back to overview</Link>
        <article className="doc">
          <div className="doc-kicker">{doc.tag}</div>
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {doc.file}
          </ReactMarkdown>
        </article>
      </div>
      {toc.length > 0 && (
        <aside className="toc-panel">
          <h4>On this page</h4>
          <ul>
            {toc.map(t => (
              <li key={t.id} className={t.level === 3 ? 'sub' : ''}>
                <button
                  type="button"
                  className={active === t.id ? 'active' : ''}
                  onClick={() => {
                    document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    setActive(t.id)
                  }}
                >{t.text}</button>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  )
}
