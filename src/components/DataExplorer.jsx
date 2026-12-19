import { Fragment, useEffect, useMemo, useState } from 'react'

const FLAGS = [
  { key: 'is_rct', label: 'RCT', cls: 'rct' },
  { key: 'is_review', label: 'Review / meta', cls: 'review' },
  { key: 'pfs', label: 'PFS / persistent', cls: 'pfs' },
  { key: 'is_case', label: 'Case report', cls: 'case' },
  { key: 'human_mech', label: 'Mechanistic', cls: 'mech' },
  { key: 'is_animal', label: 'Animal', cls: 'animal' },
  { key: 'fund_industry', label: 'Industry name', cls: 'ind' },
  { key: 'is_retracted', label: 'Retracted', cls: 'retr' }
]

function badges(r) {
  return FLAGS.filter(f => r[f.key]).map(f => (
    <span key={f.key} className={`badge ${f.cls}`}>{f.label}</span>
  ))
}

function SortHead({ label, k, sort, onSort, align }) {
  const active = sort.key === k
  return (
    <th onClick={() => onSort(k)} style={align ? { textAlign: align } : undefined}
        title={`Sort by ${label}`}>
      {label}{active ? (sort.dir === -1 ? ' ↓' : ' ↑') : ''}
    </th>
  )
}

export default function DataExplorer() {
  const [records, setRecords] = useState(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [years, setYears] = useState('all')
  const [flags, setFlags] = useState([])
  const [sort, setSort] = useState({ key: 'year', dir: -1 })
  const [openPmid, setOpenPmid] = useState(null)
  const [visible, setVisible] = useState(100)

  useEffect(() => {
    let alive = true
    const base = import.meta.env.BASE_URL || './'
    const url = (base.endsWith('/') ? base : base + '/') + 'data/records.json'
    fetch(url)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(d => { if (alive) setRecords(d) })
      .catch(e => { if (alive) setError('Could not load records: ' + e.message) })
    return () => { alive = false }
  }, [])

  useEffect(() => { setVisible(100) }, [q, years, flags, sort])

  const toggleFlag = (key) => {
    setFlags(prev => prev.includes(key) ? prev.filter(x => x !== key) : [...prev, key])
  }

  const onSort = (k) => {
    setSort(prev => prev.key === k ? { key: k, dir: prev.dir * -1 } : { key: k, dir: (k === 'year' || k === 'cited') ? -1 : 1 })
  }

  const filtered = useMemo(() => {
    if (!records) return []
    const needle = q.trim().toLowerCase()
    const out = records.filter(r => {
      if (needle) {
        const hay = `${r.title || ''} ${r.abstract || ''} ${r.journal || ''} ${r.authors || ''} ${r.pmid}`.toLowerCase()
        if (!hay.includes(needle)) return false
      }
      if (years !== 'all') {
        const y = parseInt(r.year, 10) || 0
        if (years === '2020s' && y < 2020) return false
        if (years === '2010s' && (y < 2010 || y >= 2020)) return false
        if (years === '2000s' && (y < 2000 || y >= 2010)) return false
        if (years === 'pre2000' && y >= 2000) return false
        if (years === 'core' && !(r.pfs || r.is_rct)) return false
      }
      for (const f of flags) if (!r[f]) return false
      return true
    })
    const { key, dir } = sort
    out.sort((a, b) => {
      if (key === 'cited' || key === 'year') {
        return (((Number(a[key]) || 0) - (Number(b[key]) || 0)) * dir)
      }
      return String(a[key] || '').localeCompare(String(b[key] || '')) * dir
    })
    return out
  }, [records, q, years, flags, sort])

  const hist = useMemo(() => {
    if (!records) return []
    const counts = {}
    for (const r of records) {
      const y = parseInt(r.year, 10)
      if (y >= 1990) counts[y] = (counts[y] || 0) + 1
    }
    const arr = []
    for (let y = 1990; y <= 2026; y++) arr.push({ year: y, count: counts[y] || 0 })
    const max = Math.max(1, ...arr.map(x => x.count))
    return arr.map(x => ({ ...x, pct: Math.max(2, Math.round(x.count / max * 100)) }))
  }, [records])

  const reset = () => { setQ(''); setYears('all'); setFlags([]); setSort({ key: 'year', dir: -1 }); setOpenPmid(null) }

  const shown = filtered.slice(0, visible)

  return (
    <section>
      <div className="eyebrow">Data Explorer</div>
      <h1 className="page-h1">1,804 indexed finasteride records</h1>
      <p className="muted lead">Every record from the systematic PubMed scoping (union of 5 queries). Search titles/abstracts, filter by study type or flag, sort by year or citations, and click a title to read the abstract and open PubMed. Flags are automated keyword/design heuristics — use them as a map, not as final judgement.</p>
      <div className="callout small">
        <b>Coverage note:</b> all 1,804 records were retrieved and screened programmatically (titles, abstracts, metadata, category flags, citation/retraction enrichment). Roughly 150–180 human, meta-analytic, mechanistic, and outlier records were read manually at abstract/full-text level, and ~90 sources are cited in the research paper. This is a systematic scoping review, not a dual-reviewer full-text appraisal of every record. Flagged records are candidates for reading, not verified conclusions.
      </div>

      <div className="controls">
        <div className="row">
          <input value={q} onChange={e => setQ(e.target.value)} type="search"
                 placeholder="Search title, abstract, journal, author, PMID…" aria-label="Search records" />
          <select value={years} onChange={e => setYears(e.target.value)} aria-label="Year filter">
            <option value="all">All years</option>
            <option value="core">Core (RCT or PFS/persistent)</option>
            <option value="2020s">2020–2026</option>
            <option value="2010s">2010–2019</option>
            <option value="2000s">2000–2009</option>
            <option value="pre2000">Before 2000</option>
          </select>
          <button className="btn ghost" type="button" onClick={reset}>Reset</button>
        </div>
        <div className="filters">
          {FLAGS.map(f => (
            <label key={f.key} className={flags.includes(f.key) ? 'on' : ''}>
              <input type="checkbox" checked={flags.includes(f.key)} onChange={() => toggleFlag(f.key)} />
              {f.label}
            </label>
          ))}
        </div>
      </div>

      {!records && !error && <div className="state">Loading records…</div>}
      {error && <div className="state error">{error}</div>}

      {records && (
        <>
          <div className="chart-head muted">Records per year (1990–2026)</div>
          <div className="chart-wrap">
            <div className="chart">
              {hist.map(x => (
                <div className="bar-col" key={x.year} title={`${x.year}: ${x.count} records`}>
                  <div className="bar" style={{ height: x.pct + '%' }} />
                  <span className="bar-label">{x.year % 5 === 0 ? String(x.year).slice(2) : ''}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="result-meta">
            <strong>{filtered.length.toLocaleString()}</strong> of {records.length.toLocaleString()} records shown
            {shown.length < filtered.length && ` · showing first ${shown.length}`}
          </div>
          <div className="table-scroll">
            <table className="data">
              <thead>
                <tr>
                  <SortHead label="Title / flags" k="title" sort={sort} onSort={onSort} />
                  <SortHead label="Year" k="year" sort={sort} onSort={onSort} />
                  <SortHead label="Journal" k="journal" sort={sort} onSort={onSort} />
                  <SortHead label="Cited" k="cited" sort={sort} onSort={onSort} align="right" />
                </tr>
              </thead>
              <tbody>
                {shown.map(r => (
                  <Fragment key={r.pmid}>
                    <tr>
                      <td className="title">
                        <button type="button" onClick={() => setOpenPmid(openPmid === r.pmid ? null : r.pmid)}>{r.title}</button>
                        <div>{badges(r)}</div>
                      </td>
                      <td>{r.year}</td>
                      <td>{r.journal}</td>
                      <td className="num">{r.cited == null ? '' : r.cited}</td>
                    </tr>
                    {openPmid === r.pmid && (
                      <tr className="expand">
                        <td colSpan={4}>
                          <div className="abs">
                            <h5>Abstract &amp; metadata</h5>
                            <div>{r.abstract || 'No abstract available.'}</div>
                            <div className="abs-meta">
                              <b>PMID {r.pmid}</b>
                              {r.authors ? ' · ' + r.authors : ''}
                              {r.doi ? ' · DOI ' + r.doi : ''}
                              {' · '}
                              <a href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`} target="_blank" rel="noopener noreferrer">Open on PubMed ↗</a>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          {shown.length < filtered.length && (
            <div className="more-wrap">
              <button className="btn" type="button" onClick={() => setVisible(v => v + 100)}>
                Show 100 more ({filtered.length - shown.length} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
