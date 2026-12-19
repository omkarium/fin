import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, Link, useLocation, useParams, Navigate } from 'react-router-dom'
import { DOCS, DOC_ORDER } from './content/index.js'
import MarkdownDoc from './components/MarkdownDoc.jsx'
import DataExplorer from './components/DataExplorer.jsx'

const NAV = [
  { to: '/', label: 'Home', end: true },
  ...DOC_ORDER.map(id => ({ to: `/doc/${id}`, label: DOCS[id].nav })),
  { to: '/data', label: 'Data' }
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }) }, [pathname])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => { setOpen(false) }, [loc.pathname])
  return (
    <header className="top">
      <div className="top-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="mark">F</span>
          <span>Finasteride Evidence Dossier<small>adverse effects · mechanisms · persistence</small></span>
        </Link>
        <button className="menu-btn" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={`main ${open ? 'open' : ''}`}>
          {NAV.map(n => (
            <NavLink key={n.to} to={n.to} end={n.end}
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setOpen(false)}>
              {n.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot-inner">
        <span><strong>Finasteride Evidence Dossier</strong> — educational evidence synthesis, not medical advice.</span>
        <span className="muted">Sources: PubMed/MEDLINE · OpenAlex · FDA labels · NIH LiverTox</span>
      </div>
    </footer>
  )
}

const STATS = [
  ['1,804', 'PubMed records screened', 'union of 5 systematic queries'],
  ['3.8% vs 2.1%', 'any sexual AE, 1 mg vs placebo (yr 1)', 'FDA label; n=945 vs 934'],
  ['~69% vs ~71%', 'serum DHT suppression, 0.2 vs 1 mg', 'Drake 1999, n=249'],
  ['HR 1.94', 'depression, first 18 months (older men)', 'Welk 2017; HR 1.22 later'],
  ['HR 1.62', 'persistent sexual dysfunction after 1 mg', 'Guo 2016 claims; PCPT 2026 null'],
  ['43.6% vs 15.3%', 'sexual AEs with vs without counseling', 'Mondaini 2007 nocebo RCT'],
  ['0 / 34', 'AGA trials with adequate safety reporting', 'Belknap 2015 meta-analysis'],
  ['<1%', 'transient liver enzyme rises; no acute injury', 'NIH LiverTox; FDA label']
]

function Home() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow">Evidence Dossier · Not Medical Advice</div>
        <h1>Finasteride: Effects, Mechanisms, Evidence &amp; Outliers</h1>
        <p>A structured, auditable review of finasteride's effects during treatment and after stopping — written for a lay reader considering long-term low-dose use, backed by a systematic PubMed scoping of 1,804 indexed records, official drug labels, LiverTox, and meta-analyses.</p>
        <div className="chips">
          <span className="chip">7 documents</span>
          <span className="chip">1,804 records</span>
          <span className="chip">Outlier-adjusted synthesis</span>
          <span className="chip">Interactive data explorer</span>
          <span className="chip">FAQ · Hormones &amp; Labs</span>
        </div>
      </section>

      <div className="sec-title">Read the dossier</div>
      <div className="grid cards">
        {DOC_ORDER.map(id => {
          const d = DOCS[id]
          return (
            <Link key={id} className={`card ${d.accent}`} to={`/doc/${id}`}>
              <div className="ico">{id === 'synthesis' ? 'Σ' : id === 'paper' ? '§' : id === 'report' ? '1' : id === 'deep-dive' ? '2' : id === 'audit' ? '3' : id === 'faq' ? '?' : 'H'}</div>
              <h3>{d.title}</h3>
              <p>{d.blurb}</p>
              <div className="go">Open {d.nav} →</div>
            </Link>
          )
        })}
        <Link className="card purple" to="/data">
          <div className="ico">▤</div>
          <h3>Data Explorer</h3>
          <p>Browse and search all 1,804 indexed PubMed records by keyword, year, study type, PFS/mechanistic flags, industry funding, or retraction status. Click any title for the abstract.</p>
          <div className="go">Explore data →</div>
        </Link>
      </div>

      <div className="sec-title">Bottom line at a glance</div>
      <div className="callout">
        <h3>The short version</h3>
        <ul>
          <li><strong>Real, common short-term effects:</strong> at 1 mg/day, any sexual adverse event ~3.8–4.2% vs ~2.1–2.2% placebo (year 1); ED ~1.3% vs 0.7%; most reversible. Higher rates at 5 mg (PLESS year 1: 15% vs 7% drug-related sexual AEs).</li>
          <li><strong>Expectation matters hugely:</strong> a randomized 5 mg study found sexual side effects in 43.6% of men counseled about them vs 15.3% when not — nocebo is a major effect modifier.</li>
          <li><strong>Not "just DHT":</strong> finasteride crosses the blood–brain barrier, irreversibly inhibits 5α-reductase, and lowers neuroactive steroids (allopregnanolone/DHT) — measured in human blood and CSF.</li>
          <li><strong>Persistent symptoms ("PFS") are reported in a selected minority</strong> with objective correlates in small studies. One large claims cohort (Guo 2016) finds a persistent sexual-dysfunction signal after 1 mg (HR 1.62 vs omeprazole), while PCPT 2026 (older, 5 mg, claims) is null. Causality, syndrome boundaries, and population incidence remain unproven.</li>
          <li><strong>Depression is a small real average risk, front-loaded:</strong> Welk 2017 (93,197 older men) found depression HR 1.94 in the first 18 months and 1.22 later, with no increase in completed suicide (HR 0.88).</li>
          <li><strong>No gonadal "castration":</strong> testosterone rises ~10–15%, testis volume and LH/FSH are preserved; no human testicular atrophy. "Impotence" is real but usually reversible; a small persistent minority exists.</li>
          <li><strong>Dose reality:</strong> 0.2 mg/day already lowers serum DHT ~69% vs ~71% at 1 mg — 0.25–0.5 mg is not meaningfully "less antiandrogenic"; no long-term low-dose safety data exist.</li>
          <li><strong>Liver:</strong> metabolized by CYP3A4; &lt;1% transient transaminase rises; no established clinically apparent acute liver injury; caution in liver disease.</li>
          <li><strong>Literature quality is asymmetric:</strong> industry trials under-report safety (0/34 AGA trials had adequate safety reporting); PFS specialty studies over-certain from tiny selected cohorts; FAERS signals are not incidence; animal doses are ~200–350× human mg/kg.</li>
        </ul>
      </div>

      <div className="sec-title">Key numbers</div>
      <div className="grid stats">
        {STATS.map(([big, label, small]) => (
          <div className="stat" key={big + label}>
            <b>{big}</b><span>{label}</span><small>{small}</small>
          </div>
        ))}
      </div>

      <div className="sec-title">How this dossier was built</div>
      <div className="grid cards">
        <div className="card">
          <h3>Sources</h3>
          <p>PubMed/MEDLINE (NCBI E-utilities), Europe PMC, OpenAlex, openFDA drug labels, NIH LiverTox, plus the core primary papers read in full.</p>
        </div>
        <div className="card">
          <h3>Method</h3>
          <p>Systematic scoping search → automated categorisation → manual deep-read of core human, meta-analytic, mechanistic, and outlier records → risk-of-bias and funding appraisal → claim-by-claim synthesis.</p>
        </div>
        <div className="card">
          <h3>Reading the evidence</h3>
          <p>Every record was screened programmatically; roughly 150–180 core records were read manually; ~90 sources are cited. Automated flags in the Data Explorer are candidates for reading, not verified conclusions.</p>
        </div>
      </div>
    </>
  )
}

function DocPage() {
  const { id } = useParams()
  const doc = DOCS[id]
  if (!doc) return <Navigate to="/" replace />
  return <MarkdownDoc doc={doc} />
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doc/:id" element={<DocPage />} />
          <Route path="/data" element={<DataExplorer />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
