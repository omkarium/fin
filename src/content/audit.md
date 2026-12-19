# Finasteride Literature Audit — Systematic Scoping, Outlier Register, and Trustworthiness Scorecard

**Document:** evidence audit (part of the research dossier)
**Date:** 2026-12-19

**Companion files:** the Lay Report (lay report), the Deep Dive (mechanisms + side-effect metrics + liver)
**Not medical advice.**

---

## 0. How to read this audit

You asked me to scour the literature, work methodically, and separate trustworthy from outlier papers. This document does four things:

1. **Shows the search and screening** (so the process is auditable and repeatable).
2. **Maps the evidence** by question and study type, with the numbers that matter.
3. **Builds an outlier register** — papers that deviate in design, inference, funding, sample, or replication — and **judges each fairly**, including outliers that argue *against* finasteride risk (industry/under-reporting) and outliers that argue *for* it (advocacy/forum studies).
4. **Directly answers the "impotence and castration after prolonged or partial use" claim**, separating established facts, plausible risks, and myths.

Headline: **the literature is not equally trustworthy, and it is asymmetrically untrustworthy in two opposite directions.** Large industry trials and meta-analyses give good short-term incidence but under-detect rare, delayed, and psychiatric harms. The "PFS" literature documents real suffering and some objective biological differences, but its central human studies are small, cross-sectional, self-selected, non-independent (same cohorts), and often advocacy-funded — they cannot establish population incidence or causality. Neither side alone is sufficient. The best evidence is the intersection and the large independent designs.

---

## 1. Search protocol and flow (PRISMA-style)

### 1.1 Databases
- PubMed/MEDLINE via NCBI E-utilities (primary systematic search).
- Europe PMC (full-text/open-access checks).
- OpenAlex (citation counts, retraction flags).
- openFDA drug labels (Propecia 1 mg; Proscar 5 mg).
- NIH LiverTox (finasteride; 5α-reductase inhibitor class).

### 1.2 Search strategy (executed 2026-12-19)
| Query set | String (simplified) | Records |
|---|---|---|
| Human adverse effects | `finasteride AND (adverse OR side effect OR sexual OR erectile OR libido OR ejaculat OR depression OR suicid* OR gynecomastia OR post-finasteride OR PFS OR cognition OR neurosteroid* OR "brain fog" OR persistent OR withdrawal OR discontinuation OR fertility OR semen OR sperm)` | 1,584 |
| PFS/persistent | `("post-finasteride syndrome" OR "post finasteride syndrome" OR "post-finasteride" OR "persistent sexual") AND finasteride` | 102 |
| RCTs (hair) | `finasteride AND (randomized OR randomised OR placebo) AND (hair OR alopecia OR "androgenetic alopecia" OR "male pattern")` | 213 |
| Neuro/mechanism | `finasteride AND (neurosteroid* OR allopregnanolone OR "neuroactive steroid" OR GABA)` | 280 |
| Animal | `finasteride AND (rat OR rats OR mouse OR mice OR rodent) AND (brain OR neuro* OR behavior OR behaviour OR depress*)` | 375 |
| **Union** | | **1,808 unique PMIDs** |

Parsed 1,804 full records (title, abstract, journal, year, authors, publication types, DOI, PMC, MeSH, grants, conflict-of-interest statement). Enriched 1,796 with OpenAlex citation counts/retraction flags.

### 1.3 Automated categorisation of the 1,804 records (overlapping categories)
| Category | n |
|---|---|
| Journal Article | 1,734 |
| Review | 342 |
| Randomized Controlled Trial (any) | 195 |
| Case Reports | 87 |
| Systematic Review / Meta-analysis / Network meta | 69 / 35 / 6 |
| Animal (keyword-filtered) | 369 |
| Human (non-animal) | 1,435 |
| PFS/persistent keyword match | 107 |
| Human mechanistic keyword match | 785 |
| Clinical adverse-effect keyword match | 1,027 |
| Industry name in text/COI/funding | 297 |
| Post-Finasteride Foundation in text | 1 |
| **Retracted** | **4** |

**Coverage note:** all 1,804 records were retrieved and screened programmatically (titles, abstracts, metadata, flags, citation/retraction enrichment). Roughly 100–150 core human, meta-analytic, mechanistic, and outlier records were read manually at abstract/full-text level; ~70 are cited in the manuscript. Automated flags are heuristics and identify candidates for reading, not verified appraisals.

**Screening caveat:** this is a *scoping* search, not a full PRISMA systematic review of every full text. I screened titles/abstracts of all 1,804 programmatically and read in depth the core human PFS, mechanistic, meta-analytic, RCT, pharmacovigilance, and outlier papers. Grey literature (forums, preprints, non-indexed sources) is treated as **grey evidence** and not mixed with peer-reviewed incidence estimates. This audit covers indexed papers in the searched domains plus the known major papers.

### 1.4 Retracted records found (none central to the PFS/sexual-AE debate)
| PMID | Year | Journal | Title | Why it matters |
|---|---|---|---|---|
| 10526249 | 1999 | Eur J Endocrinol | Comparison of finasteride vs flutamide in hirsutism | Retracted RCT; not AGA/PFS |
| 29641345 | 2017 | J Endourol | TURP bleeding: finasteride/dutasteride RCT | Retracted; surgical bleeding endpoint |
| 38348763 | 2024 | Skin Res Technol | Microneedling serum for AGA | Retracted; not finasteride safety |
| 41656643 | 2026 | J Cosmet Dermatol | Microneedling for AGA review | Retracted; not finasteride safety |

**Key point:** no key PFS, neurosteroid, or sexual-dysfunction paper is retracted. The problem is not fraud/retraction; it is **design, selection, inference, funding, and non-independence**.

---

## 2. The reliable anchors (what the whole literature should be calibrated against)

| Anchor | Design / N | What it establishes |
|---|---|---|
| **FDA Propecia label** (1 mg) | Pooled 12-month RCTs, n=945 vs 934; 5-year extensions; postmarketing | Decreased libido 1.8% vs 1.3%, ED 1.3% vs 0.7%, ejaculation disorder 1.2% vs 0.7%; any sexual AE 3.8% vs 2.1%; rates fall to ≤0.3%/yr by year 5; postmarketing persistent sexual dysfunction, depression, suicidal ideation, breast cancer, testicular pain, hypersensitivity, infertility. |
| **FDA Proscar label** (5 mg) | PLESS 4 yr n=3,040; PCPT 7 yr n=18,882 | Year-1 impotence 8.1% vs 3.7%, libido 6.4% vs 3.4%, ejaculate volume 3.7% vs 0.8%; years 2–4 no significant difference for impotence/libido; breast enlargement 1.8% vs 1.1%; high-grade prostate cancer 1.8% vs 1.1%. |
| **Belknap 2015** (JAMA Dermatol) | Meta-analysis of 34 AGA trials | **No trial had adequate safety reporting**; 19 partial, 12 inadequate, 3 reported no AEs; 76% ≤1 year; funnel plot asymmetry = systematic under-detection of sexual AEs; 56% industry-funded. |
| **Mella 2010** (Arch Dermatol) | 12 RCTs, 3,927 men (AGA) | ED **RR 2.22 (1.03–4.78)**, **NNH 82**; any sexual disturbance RR 1.39 (0.99–1.95); discontinuation for sexual AE RR 0.88. |
| **Lee 2019** (Acta Derm Venereol) | 15 RCTs, 4,495 men (AGA) | Any sexual dysfunction **RR 1.66 (1.20–2.30)** for finasteride. |
| **Liu 2016** (J Sex Med) | 17 RCTs, 17,494 | BPH sexual dysfunction RR 2.56 (1.48–4.42); AGA RR 1.21 (0.85–1.72, NS); AGA ED RR 0.66 (0.20–2.25, NS). |
| **Corona 2017** (Andrology) | 17 BPH RCTs, 24,463 vs 22,270 | ED OR 1.47 (1.29–1.68); hypoactive desire OR 1.54 (1.29–1.82); risk decreases with longer follow-up. |
| **PCPT 2016** (JNCI) | 13,935 men linked to Medicare, 16-yr follow-up | Depression HR 1.10 (1.01–1.19); no other long-term differences. |
| **PCPT 2026** (Urology) | 14,239 men, **267,983 person-years**, 22 PFS-related conditions | **No statistically significant association with any of 22 conditions**; authors conclude no support for PFS; notes age-related symptom ubiquity + reporting bias. |
| **2026 suicidality/neuropsych meta** (Front Urol) | 9 observational studies | **HR 1.07 (0.76–1.51), null**. |
| **2026 depression meta** (Postgrad Med) | 5 longitudinal studies, n=2.5M | Overall HR 1.31 (0.98–1.76); **non-drug controls 1.61; alpha-blocker controls 0.89** → comparator choice explains most heterogeneity; "risk likely minimal". |
| **Drake 1999 / Roberts 1999** | Dose-ranging, n=249 / n=— | 0.2 mg/day near-maximal scalp & serum DHT suppression; ≥0.2 mg effective, 1 & 5 mg superior to lower; 0.01 mg ≈ placebo. |
| **Overstreet 1999** (J Urol) | 181 men, 1 mg × 48 wk + 60 wk off | No effect on sperm concentration/count/motility/morphology; ejaculate volume −11% vs −8% placebo (NS). |
| **Castro-Magana 1996** (J Androl) | 22 men, 16–30, 10 mg × 2 yr | Testosterone ↑, DHT ↓; testis volume, LH/FSH, GnRH and hCG responses unchanged. |
| **LiverTox / FDA** | — | Hepatic CYP3A4 metabolism; <1% transient transaminase rises; no established clinically apparent acute liver injury; caution in hepatic impairment. |

These anchors define the **baseline prior**: common short-term sexual AEs are real but uncommon (~1–2% absolute for ED/libido at 1 mg); BPH-dose rates are higher; long-term large datasets show at most a small depression signal and **no PFS signal**; no gonadal failure.

---

## 3. During-treatment adverse effects — evidence summary (with numbers)

### 3.1 Sexual
- **AGA 1 mg (RCTs/label):** decreased libido 1.8% vs 1.3%; ED 1.3% vs 0.7%; ejaculation disorder 1.2% vs 0.7%; any sexual AE 3.8–4.2% vs 2.1–2.2%. Meta-analysis RR 1.66 (1.20–2.30). Mella: ED RR 2.22, NNH 82.
- **BPH 5 mg (older men):** ED 8.1% vs 3.7% year 1 (PLESS); 6.8% vs 3.2% (1-yr); 15.8% vs 6.3% at 2 yr (PROSPECT); meta OR 1.47; hypoactive desire OR 1.54; sexual dysfunction RR 2.56.
- **Semen/sperm:** 1 mg: no significant sperm effects; ejaculate volume median −11% vs −8% placebo (NS). 5 mg: ejaculate volume ≈−25%; Amory RCT: sperm count −34% at 26 wk, −16% at 52 wk, −6% at 24 wk off; motility −6–12%; reversible.
- **Persistence:** see §4. FDA label lists persistent sexual dysfunction (ED, libido, ejaculation, orgasm disorders) after discontinuation as postmarketing.

### 3.2 Psychiatric/neurological
- **Depression:** FDA postmarketing; PCPT 2016 HR 1.10 (small); 2026 meta overall HR 1.31 (NS) and comparator-dependent (non-drug 1.61 vs alpha-blocker 0.89); 2021 Pompili pooled OR 2.14 (largely from case/cohort mixtures); prospective Rahimi-Ardabili 2006 (n=128, 1 mg, 2 mo): BDI/HADS-depression rose significantly, anxiety trend; Altomare 2002 case series 19/23.
- **Suicidality:** FDA label warning; FAERS signals (ROR ~19–35; EBGM SI 1.72 below signal threshold in Ali 2015; 2026 FAERS ROR ~19–35); **2026 meta of observational studies HR 1.07 (0.76–1.51), null**; Irwig 2012 selected cohort 44% vs 3%; 2020 case series of 6 suicides.
- **Cognitive complaints/"brain fog":** common in PFS surveys (72% in Cauci), but **objective cognitive testing normal** in Basaria 2016. No RCT signal.
- **Anxiety, anhedonia, fatigue, insomnia, paresthesia/tremor:** reported in PFS cohorts/case series; not consistently elevated in RCTs.

### 3.3 Physical/endocrine
- Gynecomastia/breast tenderness/enlargement: 1 mg trials "not different from placebo" (small numbers); 5 mg PLESS year 1 breast enlargement 0.5% vs 0.1%, tenderness 0.4% vs 0.1%; years 2–4 1.8% vs 1.1% and 0.7% vs 0.3%; postmarketing; persistent case after 1 month (Farkas 2024; only 8 low-dose cases reported since 1997 → likely under-reporting).
- Male breast cancer: rare; label postmarketing; PCPT 1 vs 1; MTOPS 4 vs 0; PLESS 0 vs 2; causality unknown.
- Testosterone/estradiol: mean +~15%, within normal; LH/FSH/prolactin no clinically meaningful change; cortisol/aldosterone/thyroid/lipids/BMD no effect (label; Uygur 1998).
- Liver: see the Deep Dive Part E — CYP3A4; <1% transient transaminase rises, self-limited; no established acute liver injury.
- High-grade prostate cancer (5 mg prevention setting): 1.8% vs 1.1% (PCPT); PSA halved.
- Rare/FAERS exploratory signals: Peyronie's disease (214/860 reports, 24.9%), obstructive sleep apnea, "post-5ARI syndrome," vitiligo case, etc. — **signal-generating, not causal**.

---

## 4. Persistent effects after stopping ("PFS") — evidence map and what it actually shows

### 4.1 Core human studies (original data; not reviews)
| Study (year) | Design | N | Age | Dose / duration | Time off drug | Recruitment | Key findings | Funding/COI | Main limitations |
|---|---|---|---|---|---|---|---|---|---|
| Irwig 2011 (J Sex Med) | Cross-sectional interviews | 71 | mean 31 (21–46) | mostly 1 mg; mean 28 mo | mean 40 mo | Propeciahelp + clinic | Low libido 94%, ED 92%, low arousal 92%, orgasm 69% | — | Forum selection, recall, no controls/hormones |
| Irwig 2012 (J Clin Psychiatry) | Cross-sectional + community controls | 61 vs 29 | — | former users | ≥3 mo | Forum/clinic | BDI≥14 75% vs 10%; suicidal thoughts 44% vs 3% | — | Same/similar cohort, selected, recall |
| Irwig 2012 (J Sex Med) "permanent?" | Follow-up survey | subset | — | — | — | — | Many report persistence | — | No control, self-report |
| Irwig 2013 (Alcohol Clin Exp Res) | Cross-sectional | 83 (63 drinkers) | — | — | ≥3 mo | Forum | 65% reduced alcohol; mean 5.2→2.0 drinks/wk | — | No control; recall |
| Caruso/Melcangi 2013 (J Sex Med) | Case-control CSF/plasma | 3 vs 5 | — | 1–1.25 mg | — | PFS network | CSF THP↓, isopregnanolone↓, DHT↓, T↑, E2↑ | PFS Foundation | n=3; same group |
| Di Loreto 2014 (PLoS One) | Case-control foreskin biopsy | 8 vs 11 | 29–43 vs 23–49 | 1 mg, persistent >6 mo | — | Clinic/network | AR+ stromal 40.0% vs 23.4%; epithelial 80.6% vs 65.0%; nerve density similar | — | n=8; same Italian cohort |
| Cecchin 2014 (Int J Biol Markers) | Genetic case-control | 69 AGA+PFS vs 91 AGA vs 76 no-AGA | — | — | — | Italy/network | AR (CAG)/(GGN) extreme alleles more frequent | — | Same cohort, not replicated |
| Irwig 2014 (JAMA Dermatol) | Cross-sectional hormones/semen | former users | — | — | — | — | Androgen levels/semen parameters (see paper) | — | Small; abstract not indexed |
| Cauci/Chiriaco 2016 (Andrology) | Retrospective questionnaire (100-item, ASEX, AMS) | 79 | mean 33.4 (22–50) | 72% 1 mg, 23% 1.25 mg, 5% 0.5 mg; mean 27.3 mo | mean 44.1 mo | Clinic + Propeciahelp (62) | Loss penile sensitivity 87%, ejac force↓82%, low penile temp 79%, ejaculate volume↓73%, anhedonia 76%, concentration↓72%, muscle loss 52%, gynecomastia 10% | — | Forum selection, recall, no controls; overlapping cohort |
| Caruso 2015 (J Steroid Biochem Mol Biol) | Case-control CSF/plasma | 7 vs 12 | mean 38 | 1–1.25 mg; mean 727 d | median 1635 d | PFS network | CSF PROG/DHP/THP/isopreg/DHT↓; PREG/T/3α-diol↑; plasma PREG/DHP/THP changes | PFS Foundation | n=7; same group; single timepoint |
| Basaria 2016 (JCEM) | 3-group cross-sectional; fMRI, hormones, genetics | 25 symptomatic vs 13 asymptomatic users vs 18 never-users | ~36 | median 1 mg; 1.7 vs 1.0 yr | 3.5 vs 3.0 yr | Physician/ads | **No androgen deficiency; normal DHT, T/DHT, tissue markers, AR/SRD5A sequences**; lower IIEF, moderate depression; **fMRI abnormal in arousal/depression circuits**; normal objective cognition | PFS Foundation support; Harvard-run | Cross-sectional, causality open; modest N |
| Melcangi 2017 (J Steroid Biochem Mol Biol) | Case-control psychiatric+andrological+CSF+nerve | 16 vs 25 (CSF 14) | mean 32 | 1–1.25 mg; mean 1037 d | median 1970 d | Italian PFS network | 100% ED (62.5% severe); 50% MDD; 25% abnormal pudendal SEP; CSF DHT/PROG/DHP/PREG/E2↓, T/DHEA↑; normal testis volume | PFS Foundation | Small; same cohort; heterogeneous vs earlier |
| Healy 2018 (Int J Risk Saf Med) | Voluntary web case series | 300 (mixed drugs) | — | — | — | RxISK.org | Enduring sexual dysfunction (genital anesthesia, pleasureless orgasm, loss libido, impotence) across antidepressants/5ARI/isotretinoin | — | No denominator, mixed drugs, self-report |
| Walf 2018 (Am J Mens Health) | Forum post content analysis | 244 | — | — | — | Propeciahelp | Categorized AEs (antiandrogenic 32%, estrogenic 19%, central 30%, etc.) | — | Forum self-report, no control |
| Melcangi 2019 (Endocr Connect) | CSF/blood methylation pilot | 16 vs 20 | — | — | — | Italian network | **SRD5A2 promoter methylated in CSF 56.3% vs 7.7%; none in blood** | — | Pilot; same cohort; causality/pre-natal vs induced unclear |
| Khera 2020 (Transl Androl Urol) | Case-control penile Doppler | 25 vs 28 | young | AGA | — | Clinic | 68% of 5ARI users had penile vascular abnormality; higher PHQ-9; 2 suicides | Khera COI (Endo, AbbVie, Boston Scientific) | Selected clinic; controls not fully comparable; observational |
| Howell 2021 (J Sex Med) | Case-control penile skin RNA | 26 vs 26 | median 38 vs 41 | — | — | Single center | 1,446 up / 2,318 down genes; AR expression higher; serum androgen markers & CAG repeats normal | — | Selection bias (severe phenotypes), no pre-exposure tissue, no causality |
| Borgo 2021 (J Endocrinol Invest) | Gut microbiota pilot | 21 vs 10 | — | — | — | Italian network | Lower α-diversity; altered Faecalibacterium/Ruminococcaceae etc. | — | Pilot; small; no replication |
| Li 2022 (Transl Androl Urol) | Case report + NGS | 3 | 20–30 | — | 1–3 yr | China | Variants in CA8, VSIG10L2, HLA-B, KRT38, HLA-DRB1 | — | n=3; exploratory |
| Jędrzejczyk 2026 (J Clin Med) | Cross-sectional observational | 129 | adults | median 24 mo | median 8 mo | Symptomatic cohort | ED stable over 6 mo; depression/anxiety improved somewhat but not normalized; higher cumulative exposure/older age worse scores | None declared | Symptomatic selected; short follow-up; no controls |
| **PCPT 2026 (Urology)** | **RCT (5 mg × 7 yr) linked to Medicare claims** | **14,239 (267,983 person-years)** | **≥55** | **5 mg** | **median ~20 yr** | **Trial population + claims** | **None of 22 PFS-related conditions associated with finasteride vs placebo** | NIH grants; some author COI (AstraZeneca) | Older men; 5 mg; claims-based diagnoses, not PFS questionnaire; cannot exclude rare young-user syndrome |
| PCPT 2016 (JNCI) | RCT linked claims | 13,935 | ≥55 | 5 mg | median 16 yr | Trial | Depression HR 1.10; no other long-term differences | NIH | Same limitations |

### 4.2 What is consistent across PFS studies
- Symptom cluster: low libido, ED, decreased arousal/orgasm, genital numbness/sensitivity loss, reduced ejaculate volume/force, anhedonia, poor concentration, fatigue, sleep problems, anxiety.
- Most patients are young (mean ~31–35), healthier than general population, and used ~1 mg/day for months–years; symptom onset often **during** use (Cauci 90%) and persists **years** after stopping (median 1.6–5.4 yr off in Melcangi/Caruso cohorts; mean ~3.3–3.7 yr in Irwig/Cauci).
- Some objective correlates reported in subsets:
  - CSF neuroactive steroid shifts (DHT, PROG, DHP, THP down; T up) — repeated by same group, not independently replicated.
  - fMRI differences in arousal/depression circuitry — Basaria, independent-ish (Harvard) but cross-sectional.
  - Higher AR in genital skin (n=8; n=26 gene expression) — two groups, small.
  - Pudendal nerve SEP abnormality 25% (n=16).
  - Penile Doppler vascular abnormality 68% (n=25, selected).
  - SRD5A2 promoter methylation in CSF 56% vs 8% (n=16/20, pilot).
- **No evidence of** persistent androgen deficiency, persistent peripheral DHT deficiency, testicular atrophy, or HPA-axis failure.

### 4.3 What the PFS literature cannot tell us
1. **Incidence / risk** — there is no denominator; all clinic/forum cohorts are selected for symptoms. The only placebo-controlled long-term look (PCPT 2026) found no signal, but it cannot exclude a rare syndrome in young AGA users.
2. **Causality** — every human PFS study is cross-sectional or retrospective; no study measured pre-finasteride biomarkers and followed men prospectively through treatment and withdrawal with a control arm.
3. **Independence** — most PFS biomarker papers come from one Italian network (Melcangi/Caruso/Cauci/Trombetta) reusing the same patients; another cluster from one US center (Khera/Baylor). Apparent replication is partly cohort reuse.
4. **Specificity** — depression/anxiety/sexual dysfunction are common in the general population and in men with hair loss; PFS cohorts excluded prior diagnoses by self-report only.
5. **Dose/duration** — almost all data are 1 mg (or 5 mg BPH); low-dose and intermittent use are essentially unstudied.

---

## 5. OUTLIER REGISTER

### 5.1 Operational definition used here
A paper is flagged as an **outlier** if one or more of:
- (D) **Design mismatch**: causal/permanence/incidence claim from cross-sectional, case-series, or forum data.
- (S) **Selection**: recruitment through support forums/clinics with no population sampling; no denominator.
- (N) **Tiny N** relative to the claim (<30, often <10).
- (I) **Inference leap**: biomarker difference or disproportionality treated as causation.
- (M) **Model mismatch**: animal dose 100–350× human mg/kg treated as human-like; or non-human species.
- (F) **Funding/ideological COI**: industry or advocacy foundation with a stake in the result.
- (R) **Replication failure / non-independence**: same cohort republished; no independent replication.
- (E) **Extreme/contradictory effect**: estimate far from the large-study baseline without a design able to justify it.
- (Q) **Quality issues**: internal inconsistency, retraction, unvalidated instrument, unclear methods.
- (P) **Publication venue concern**: predatory/low-quality journal (use cautiously; MEDLINE indexing is not a quality guarantee).

### 5.2 Outliers that **overstate harm** (or are methodologically weak pro-PFS evidence)

| Paper | Flag(s) | Why it is an outlier / how to weigh it |
|---|---|---|
| **Cauci/Chiriaco 2016** (79 PFS men) | S, D, R | 62/79 recruited from Propeciahelp; 66 previously described in other papers; no controls; self-report; 87% penile sensitivity loss is a selected-sample percentage, not a risk. Valuable for symptom description only. |
| **Irwig 2011 / 2012 series** | S, D, R | Forum-recruited overlapping samples; no hormones; recall bias. High citation counts (304, 188) reflect influence, not study quality. Valuable as first characterization, weak for causality/incidence. |
| **Melcangi/Caruso cohort (2013–2021)** | N, S, F, R | n=3–16 vs 5–25; all from Italian PFS network; Post-Finasteride Foundation funding acknowledged; same patients reused across papers; inconsistent steroid patterns across studies (authors admit heterogeneity). Valuable hypothesis-generating biology; not independent confirmation. |
| **Di Loreto 2014 / Howell 2021** | N, S | n=8 vs 11; n=26 vs 26; penile skin from selected patients; no pre-exposure tissue; AR changes are real-looking but not replicated outside these groups; no causality. |
| **Khera 2020 penile Doppler** | N, S, D | n=25 vs 28 clinic sample; 68% vascular abnormality without matched control Doppler clearly; 2 suicides (tragic but not evidence of rate). |
| **Melcangi 2019 SRD5A2 methylation pilot** | N, R, Q | n=16 vs 20; CSF cell methylation; same cohort; cannot distinguish prenatal vs induced; no blood signal; single pilot, un-replicated. Important as a **first lead**, not proof. |
| **Healy 2018 (300 cases) / Healy 2022 criteria** | S, D, N | Voluntary RxISK reports, mixed drugs (SSRIs/isotretinoin/5ARI), no denominator; useful to define a syndrome clinically, not to estimate risk or attribute to finasteride. |
| **Walf 2018 forum analysis** | S, D | 244 forum posts; content analysis; no control; cannot give incidence. |
| **Trüeb 2019 "delusional disorder / mass psychogenic illness"** | N, Q, I | Single case report + hypothesis; not data on PFS prevalence; belongs to the opposite extreme (see §5.3). Interesting only as a reminder of nocebo/somatic symptom disorder. |
| **2026 Jędrzejczyk cross-sectional (129)** | S, D | Symptomatic cohort, median 8 mo off; no controls; exposure–severity association cross-sectional; cannot prove cumulative dose causes severity. |
| **Ali 2015 FAERS (persistent SD/suicidality)** | I | EBGM 28 for SD, but SI EBGM 1.72 below signal threshold; FAERS has no denominator, publicity/pharmacovigilance bias. Signal generation only. |
| **Finasteride–suicide postmarketing case series (2020, n=6)** | N, S | 6 volunteer-reported deaths; cannot estimate risk; confirms label concern, not incidence. |
| **Gupta 2020 "OSA" (Skinmed)** and **Peyronie's FAERS (2023)** | I, Q | Disproportionality signals only; no clinical confirmation; could be confounding/channeling. |
| **Animal "PFS model" studies (Diviccaro, Giatti 2024, etc.)** | M, N | Rat doses ~3–5 mg/kg/day = ~200–350× human 1 mg mg/kg; n=4/group in transcriptome study; valuable mechanism, but not human risk estimates. |

### 5.3 Outliers that **understate harm / dismiss PFS** (or are methodologically weak anti-PFS evidence)

| Paper | Flag(s) | Why it is an outlier / how to weigh it |
|---|---|---|
| **PCPT 2026 "No Evidence of PFS"** (14,239 men, 267,983 py) | E(opposite), Q | Strongest design (randomized 5 mg vs placebo, long Medicare follow-up) but **older men (≥55), 5 mg, claims-based diagnoses**, not PFS-specific questionnaires; cannot rule out a rare syndrome in young AGA users or subtle cognitive/sexual symptoms not coded in claims. It is a major counterweight and should not be dismissed — but it does not "disprove" PFS in young hair-loss users; it makes a **common, large-effect PFS unlikely**. |
| **Trüeb 2019** (delusional disorder) | N, I | Single case; hypothesis of mass psychogenic illness; no epidemiologic data. |
| **Gupta 2025/2026 FAERS "nocebo" papers** | I, Q | Inferences from FAERS reporting spikes post-2012; FAERS cannot distinguish nocebo from true effect; also could reflect publicity/legal advertising and improved reporting. No control for actual incidence. |
| **Rivetti 2025 "Pre-existing vulnerability?"** | Letter, no data | Opinion; hypothesis only. |
| **Spanish dermatologist survey 2026** | Survey | 83% never saw a PFS case; 98% think psychogenic; reflects clinical perception, not incidence (young AGA PFS patients may not return to dermatologists; ascertainment/selection). |
| **2019 "PFS – does it really exist?"** | Review | Concludes PFS exists; not an outlier, but illustrates how even reviews use selected case data. |
| **2022 "How routine pharmacovigilance failed"** | Opinion | Commentary (no abstract/data); valid critique of passive surveillance, not new evidence. |
| **Industry-funded pivotal trials / old RCT safety reporting** | F, Q | Under-detect sexual AEs (Belknap funnel plot), short follow-up; not "fraudulent" but systematically biased toward safety. Include in outliers on the **under-reporting** side. |
| **"PFS is permanent" claims from cross-sectional biomarker studies** | I, D | Showing a difference years later in symptomatic men does not prove the drug caused permanent damage; could be pre-existing trait or consequence of chronic symptoms. |

### 5.4 Judgement on "not all papers are trustworthy"
**You are right, but the problem is bidirectional and mostly about inference, not fabrication.**
- No central paper is retracted.
- The **industrial trials** are trustworthy for short-term efficacy/common AEs but systematically under-report rare/psychiatric/long-term events (Belknap).
- The **PFS specialty literature** has genuine objective findings (fMRI, CSF steroids, AR, methylation pilot, nerve tests) but is dominated by small selected cohorts, cohort reuse, and advocacy funding; it overstates certainty about permanence and population risk.
- The **large independent data** (PCPT, national cohorts, meta-analyses) are the best source for incidence and show: small real short-term sexual risk; small/uncertain depression signal; **no large PFS signal**; **no gonadal failure**.
- The most defensible synthesis treats PFS as **a real but rare/heterogeneous, incompletely characterized vulnerability phenomenon in a susceptible subgroup**, not as a proven common consequence and not as a fiction.

---

## 6. "Impotence and castration after prolonged or partial use" — direct analysis

### 6.1 Definitions first
- **Impotence** = erectile dysfunction (ED) — a symptom; real and reported during and after use.
- **Castration** = ablation of testicular function (surgical or "chemical" via GnRH agonists/antiandrogens that suppress testosterone or block the androgen receptor). Finasteride is **not** a castrating agent: it inhibits 5α-reductase, lowers DHT, and does **not** lower testosterone (it raises T ~10–15%), does not change LH/FSH meaningfully, and does not shrink testes.

### 6.2 What the evidence says about "castration"
| Claim | Evidence | Verdict |
|---|---|---|
| Finasteride shrinks/destroys testicles | Testis volume normal in PFS (Melcangi 2017) and users/controls (Basaria 2016); 10 mg/day × 2 yr preserved testis volume, LH/FSH, GnRH and hCG responses (Castro-Magana 1996); rat 2 mg/kg × 10 mo no testis weight/spermatogenesis change (Rhoden 2002). | **Not supported in humans.** High-dose mice show seminiferous vacuolization (Santana 2025, 5 mg/kg), and paternal rat/mouse offspring studies show transgenerational testicular/metabolic changes (Kur 2021, Rzeszotek 2022, 2026) — animal high-dose/transgenerational data, not human castration. |
| Finasteride shuts down testosterone ("chemical castration") | T rises ~10–15% (label; Castro-Magana; Uygur; Melcangi PFS T high/normal); LH/FSH unchanged; no androgen deficiency in Basaria. | **False.** DHT reduction ≠ testosterone ablation. Calling 5ARI "chemical castration" conflates it with GnRH analogs/antiandrogens. |
| Finasteride causes permanent infertility/azoospermia | 1 mg: no significant sperm effect (Overstreet 1999); 5 mg: reversible sperm count decrease (Amory 2007); rare case reports of azoospermia/severe oligospermia that improved after stopping (Liu 2008, n=2). | **Rare, usually reversible; not castration.** |
| Finasteride causes permanent impotence in everyone who takes it | RCT ED rates 1.3–1.4% vs 0.7–0.9% at 1 mg; 5 mg higher (8.1% vs 3.7% year 1; 15.8% vs 6.3% at 2 yr); most resolve on stopping; persistent ED reported in a selected minority (PFS cohorts, label postmarketing). PCPT 2026 no PFS signal in older men; 2026 J Clin Med selected cohort: ED stable over 6 mo off drug. | **No. ED is real but usually reversible; persistent ED occurs in a minority and its population rate is unknown.** |
| "Prolonged use" makes it more likely | Label: sexual AE incidence **decreases** with duration (≤0.3%/yr by year 5); PLESS years 2–4 no significant difference; PCPT 20-yr no signal. PFS cohorts mostly used months–years and are selected; 2026 cross-sectional found cumulative exposure associated with worse scores (selected, cross-sectional). No validated duration threshold. | **Not established; possibly subgroup-specific.** |
| "Partial use" (short course/stopping/intermittent) is safer | Basaria enrolled symptomatic men after **≥7 days**; case reports after 1 month (gynecomastia); some report symptoms after a few doses. But 0.2 mg/day already near-maximal DHT suppression, and 5α-R inhibition is irreversible with slow enzyme turnover — so "partial/intermittent" may not spare the pathway. No long-term low-dose/intermittent safety data. | **No evidence that partial use is risk-free; no incidence data for short/intermittent exposure.** |

### 6.3 Where the "castration" belief comes from
1. **Loose colloquial use** of "chemical castration" for any antiandrogen effect (5ARI lowers a potent androgen).
2. **Real symptom overlap** with hypogonadism (low libido, ED, fatigue, depression) — but in PFS men measured testosterone is normal/high, so symptoms are not explained by androgen deficiency.
3. **Animal high-dose testicular toxicology** (mice/rats at 5+ mg/kg, paternal transgenerational studies) being read as human castration.
4. **Anecdotes/forums** amplified by litigation/media and selection bias.
5. **Genuine persistent genital symptoms** (numbness, penile vascular/nerve findings) being interpreted as "castration" rather than as a specific sexual/neurological syndrome.

---

## 7. Dose, duration, partial/intermittent use — what actually changes risk

- **Dose-response for DHT suppression is already near-saturated at 0.2 mg/day** (Drake 1999: serum DHT −68.6% at 0.2 mg vs −71.4% at 1 mg; scalp DHT −56.5% vs −64.1%). Therefore **0.25–0.5 mg is not a meaningfully "less antiandrogenic" dose**; it captures most of the mechanism and most of the hair benefit. No long-term safety data exist at these doses.
- **5 mg (BPH dose)** gives higher short-term sexual AE rates than 1 mg, consistent with some dose-response at the top end, but DHT suppression difference (72% vs 71%) is small; the difference may relate to population (older, comorbid) and chance/reporting.
- **Duration:** trial and PLESS data show early sexual AEs (year 1) and no increase with continued use; PFS cases usually occur within months–years but are selected. No validated "safe duration."
- **Intermittent/partial dosing:** no prospective data; pharmacodynamics (slow enzyme turnover, irreversible inhibition) predict persistent suppression; cannot be assumed safer.
- **Age:** young (18–41) AGA trials have low rates; older BPH men (≥50–64) have higher rates. PFS cohorts are young (~30–35). PCPT (≥55, 5 mg) found no PFS signal, raising the possibility that the young AGA group is the relevant susceptible population — but that is an unresolved hypothesis, not established.

---

## 8. Mechanism evidence grading (what to trust)

| Claim | Best human evidence | Animal evidence | Grade |
|---|---|---|---|
| Finasteride lowers DHT and other 5α-reduced neurosteroids | Duskova 2010 (blood, n=12); Caruso 2015/Melcangi 2017 (CSF, n=7/14) | Extensive | **High** (biochemical effect); **Moderate** for brain levels in humans (CSF data, small) |
| Finasteride affects brain circuits of arousal/mood | Basaria 2016 fMRI (n=25/13/18) | Rodent neurogenesis/neuroinflammation | **Moderate** association; causality open |
| Androgen receptor upregulation in PFS tissue | Di Loreto 2014 (n=8); Howell 2021 (n=26) | Giatti 2016 (rat AR persists) | **Moderate/Low** (small, selected, not independently replicated) |
| Altered CSF neurosteroids persist years after stopping | Caruso 2015; Melcangi 2017 | Rat studies | **Moderate** (same group/cohort; inconsistent patterns) |
| Epigenetic change (SRD5A2 methylation) | Melcangi 2019 pilot (n=16/20; CSF 56% vs 8%) | Reprogramming plausible | **Low** (single pilot, un-replicated, causality unclear) |
| Gene-expression differences in PFS | Howell 2021 (1,446/2,318 genes) | Giatti 2024 transcriptome (high-dose rats) | **Low–Moderate** (small, no pre-exposure data; pathway-level rat data) |
| Peripheral neuropathy | Melcangi 2017 (25% abnormal pudendal SEP) | Diviccaro 2024 NOS/autonomic (reversible) | **Low–Moderate** (objective, n=16) |
| Gut microbiome alteration | Borgo 2021 pilot (21 vs 10) | Diviccaro 2019 | **Low** (pilot) |
| Permanent gonadal/HPA failure | — (evidence against) | High-dose animal testis changes only | **Not supported** |
| Liver injury | LiverTox: <1% transient transaminase rises, no established acute injury | — | **Very low risk** |

---

## 9. Trustworthiness scorecard (how much weight to give each source type)

| Source type | Examples | Trust for incidence | Trust for causality | Trust for mechanism |
|---|---|---|---|---|
| FDA label / pooled pivotal RCTs | Propecia/Proscar labels; PLESS; PCPT | High (short-term); moderate (rare/long-term) | High for common AEs | — |
| Independent meta-analyses of RCTs | Mella 2010; Lee 2019; Corona 2017 | High | High (for during-treatment) | — |
| Large independent population cohorts/claims | PCPT 2016/2026; Nordic registry; 2026 depression meta | Moderate–High (misclassification/claims limits) | Moderate–High | — |
| Controlled human mechanistic (fMRI, hormones) | Basaria 2016 | — | Moderate (cross-sectional) | Moderate |
| Small case-control biomarkers | Caruso, Melcangi, Di Loreto, Howell, Khera, Melcangi 2019 | Low | Low | Low–Moderate (hypothesis) |
| Forum/clinic surveys | Irwig, Cauci, Ganzer, Walf, Jędrzejczyk | Very low (no denominator) | Very low | Low (symptom description) |
| Voluntary case series/pharmacovigilance | FAERS studies, Healy, suicide series | Very low (signals only) | Very low | Low |
| Animal mechanistic | Giatti, Diviccaro, Soggiu | — | Very low for human causality | Moderate (mechanism), low for human dose extrapolation |
| Opinion/letters/hypothesis papers | Trüeb, Rivetti, Irwig commentary | None | None | None |

---

## 10. What would actually settle the open questions

1. **Prospective, pre-registered cohort** of men starting finasteride (including 0.25–0.5 mg and intermittent use), with **baseline** sexual function, mood (validated scales), hormones, neurosteroids, and matched non-users, followed during treatment and ≥2–5 years after stopping.
2. **Embedded randomized withdrawal** design: responders to finasteride randomized to continue vs placebo for 1 year, with standardized PFS outcome definitions.
3. **Independent replication** (different groups, different countries) of the CSF neurosteroid, AR, methylation, and fMRI findings, with asymptomatic former-user controls and pre-exposure sampling.
4. **Long-term low-dose safety study** (0.2–0.5 mg) with DHT/neurosteroid pharmacodynamics and sexual/psychiatric endpoints.
5. **Genetic/biomarker stratification** with pre-specified hypotheses (AR CAG/GGN, SRD5A2, steroid pathway genes) in large samples.
6. **Standardized PFS case definition** and registry with denominators (e.g., linkage of prescriptions to validated outcome diagnoses in young AGA users, not just older BPH cohorts).

---

## 11. Bottom line for the reader

- **Trust the large trials, labels, and meta-analyses for common short-term risks**: ED/libido/ejaculation are real but uncommon at 1 mg (absolute ~1–4% above placebo over 1 year), more common at 5 mg in older men, mostly reversible.
- **Trust the big long-term data over forum cohorts for permanence and "castration"**: no testicular atrophy, no testosterone shutdown, no HPA failure; PCPT 2026 (14k men, 20 years) found no PFS signal. "Castration" is a myth/conflation; "impotence" is a real but usually reversible symptom with a rare persistent tail.
- **Do not dismiss PFS either**: a consistent symptom cluster, objective fMRI/CSF/tissue/nerve findings in selected groups, and FDA/regulator label changes show a biological signal in a susceptible minority. But the human literature is small, selected, non-independent, and partly advocacy-funded, so **incidence and causality remain unproven**.
- **Outliers exist on both sides**: over-claiming PFS from tiny forum cohorts; over-dismissing it from claims data/opinion; industry under-reporting (Belknap); animal dose extrapolation; pharmacovigilance treated as incidence.
- **For your 0.25–0.5 mg plan**: you are not lowering DHT much vs 1 mg; you are choosing a dose with no long-term safety data but likely a similar mechanism; the main proven downside is small short-term sexual risk; the rare persistent risk is real but unquantified; gonadal "castration" is not supported.

---

## Appendix A — Priority papers to read in full (if a fresh session continues)
1. Basaria 2016 (JCEM) — PMID 27662439.
2. PCPT 2026 (Urology) — PMID 42628582; PCPT 2016 — PMID 27565902.
3. Melcangi 2017 — PMID 28408350; Caruso 2015 — PMID 24717976; Melcangi 2019 — PMID 31272082.
4. Di Loreto 2014 — PMID 24959691; Howell 2021 — PMID 34247957; Khera 2020 — PMID 32676403.
5. Cauci 2016 — PMID 26763726; Irwig 2011 — PMID 21418145; Irwig 2012 — PMID 22939118.
6. 2026 depression meta — PMID 41725117; 2026 suicide meta — PMID 42890027; 2016 sexual meta — PMID 27475241; 2017 BPH meta — PMID 28453908; 2010 Mella — PMID 20956649; Lee 2019 — PMID 30206635.
7. Belknap 2015 — PMID 25830296; Drake 1999 — PMID 10495374; Roberts 1999 — PMID 10495375; Overstreet 1999 — PMID 10492183.
8. Farkas 2024 (persistent gynecomastia) — PMID 38660487; Liu 2008 (spermatogenic failure) — PMID 18054928.
