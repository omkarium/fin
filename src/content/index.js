import report from './report.md?raw'
import deepDive from './deep-dive.md?raw'
import audit from './audit.md?raw'
import faq from './faq.md?raw'
import hormones from './hormones.md?raw'
import paper from './paper.md?raw'
import synthesis from './synthesis.md?raw'

export const DOCS = {
  synthesis: {
    id: 'synthesis',
    title: 'Integrative Synthesis',
    nav: 'Synthesis',
    tag: 'Adjudicated verdicts',
    blurb: 'Outlier-adjusted, claim-by-claim adjudication across all study designs, with updated certainty grades and a rejection log for unreliable evidence.',
    file: synthesis,
    accent: 'teal'
  },
  paper: {
    id: 'paper',
    title: 'Research Paper',
    nav: 'Paper',
    tag: 'Systematic scoping review',
    blurb: 'Full manuscript: abstract, methods, results, tables, flags, certainty grading, discussion, conclusion, declarations and references.',
    file: paper,
    accent: 'amber'
  },
  report: {
    id: 'report',
    title: 'Lay Report',
    nav: 'Lay Report',
    tag: 'Start here',
    blurb: 'Plain-language synthesis of what is proven, what is uncertain, and what it means for long-term low-dose use.',
    file: report,
    accent: 'blue'
  },
  'deep-dive': {
    id: 'deep-dive',
    title: 'Deep Dive',
    nav: 'Deep Dive',
    tag: 'Mechanisms & catalogue',
    blurb: '5α-reductase, neurosteroids, brain circuits, receptor changes, full side-effect catalogue with statistics, and liver.',
    file: deepDive,
    accent: 'teal'
  },
  audit: {
    id: 'audit',
    title: 'Evidence Audit',
    nav: 'Audit',
    tag: 'Quality & outliers',
    blurb: 'Search flow, persistent-symptom study table, outlier register in both directions, and trustworthiness scorecard.',
    file: audit,
    accent: 'amber'
  },
  faq: {
    id: 'faq',
    title: 'Patient FAQ',
    nav: 'FAQ',
    tag: 'Community questions',
    blurb: 'What patients and online communities ask — common, severe, and rare side effects answered with evidence, plus myth-busting.',
    file: faq,
    accent: 'blue'
  },
  hormones: {
    id: 'hormones',
    title: 'Hormones & Labs',
    nav: 'Hormones & Labs',
    tag: 'Gynecomastia & testing',
    blurb: 'Estrogen/androgen balance, pre-existing gynecomastia, every chemical affected, and which blood tests to order with which method.',
    file: hormones,
    accent: 'purple'
  }
}

export const DOC_ORDER = ['synthesis', 'paper', 'report', 'deep-dive', 'audit', 'faq', 'hormones']
