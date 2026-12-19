# Finasteride — Deep Dive: Mechanisms, Numbers, and the Full Side-Effect Catalogue

Sources: the core papers, plus verified PubMed/Europe PMC/openFDA/LiverTox data. Not medical advice.

---

## PART A — GOING DEEPER ON MECHANISM

### A1. What finasteride actually does at the enzyme level (and why the effect outlasts the drug)

- Finasteride is a **competitive, mechanism-based ("suicide") inhibitor** of 5α-reductase type II. It is not just a reversible blocker: the enzyme reduces finasteride to dihydrofinasteride and forms a **covalent adduct with NADP+**, permanently inactivating that enzyme molecule until the cell makes new enzyme.
- Selectivity: **~100-fold for type II over type I** (IC50 4.2 nM vs 500 nM in human scalp/prostate tissue). Type I provides ~1/3 of circulating DHT, type II ~2/3.
- Enzyme-complex turnover is **slow: t½ ≈ 30 days for type II, 14 days for type I**.
- Finasteride plasma half-life is only **~4.5–6 hours** (8 h in men >70), yet DHT suppression and effects persist far longer because of irreversible enzyme inactivation and slow resynthesis. This is the药理 basis for once-daily dosing and for why effects can linger.
- Finasteride has **no affinity for the androgen receptor** and no intrinsic androgenic, anti-androgenic, estrogenic, anti-estrogenic, or progestational activity (FDA label). Every downstream effect is therefore from **lowering 5α-reduced steroids**, not from direct receptor blockade.
- It **crosses the blood–brain barrier** (explicitly stated in the FDA label; also implied by human CSF neurosteroid changes).
- It also inhibits **5α-reductase type III** (found mainly in brain, mammary gland, skin, testis, etc.) and, per Giatti 2024, has a second off-target: it inhibits **PNMT** (phenylethanolamine N-methyltransferase), the enzyme converting norepinephrine → epinephrine. That gives a non-5α-reductase route to altering autonomic/neurotransmitter function.

### A2. The steroid network finasteride perturbs

Finasteride does not simply "block DHT." It blocks the 5α-reduction step on several steroids:

```
Cholesterol → Pregnenolone (PREG) → Progesterone (PROG) → Dihydroprogesterone (DHP) → Allopregnanolone (THP)
                                             │                        │
                                             │ 5α-R                   │ 3α-HSD
                                             ▼                        ▼
                                         (blocked)              GABA-A positive modulator
                                                                 (anxiolytic, antidepressant,
                                                                  pro-neurogenic, sleep)

Testosterone (T) → Dihydrotestosterone (DHT) → 3α-diol / 3β-diol
        │                  │                          │
        │ 5α-R             │ AR agonist               │ GABA-A modulator
        ▼                  ▼                          ▼
    (blocked)         androgenic +               neuroactive
                      neuroactive

DHEA → androstenedione → T;  DHEA also acts on GABA-A, NMDA, sigma-1
Corticosterone/DOC → 5α-reduced metabolites (also 5α-R dependent)
```

Key functional roles of the molecules finasteride lowers:
- **Allopregnanolone (THP):** the brain's endogenous calming steroid; positive allosteric modulator of GABA-A. Low levels are linked to depression, anxiety, and impaired stress response; it also promotes hippocampal neurogenesis and myelination. This is the single most plausible molecular link between finasteride and mood/anxiety symptoms.
- **Isopregnanolone:** functionally opposes allopregnanolone at GABA-A; finasteride lowers it too, so GABA-A modulation is not simply "less calming" — the balance shifts.
- **DHT:** not only a peripheral androgen but a neuroactive steroid; it modulates GABA-A and androgen receptors in brain regions controlling sexual motivation, arousal, and mood.
- **3α-diol:** metabolite of DHT; GABA-A active and androgen-receptor active, so blocking 5α-R changes both its androgenic and neurosteroid actions.
- **17β-estradiol:** aromatase product of testosterone; in PFS CSF it was decreased despite T being increased (Melcangi 2017), suggesting altered local aromatization/metabolism in the CNS.
- **Pregnenolone/DHEA:** upstream precursors with their own neuroactive effects; measured as altered (often changed in the opposite direction to their 5α-reduced products), showing the whole pathway rebalancing.

**Important asymmetry:** the brain and CSF do not mirror plasma. Caruso 2015 and Melcangi 2017 both found steroid changes in CSF that were absent or opposite in blood (e.g., PREG fell in CSF but rose in plasma; DHT and 17β-E fell only in CSF; THP fell in plasma but was unchanged in one CSF dataset). Because the brain synthesizes neurosteroids locally and has a different enzyme/receptor composition, **blood tests cannot tell you what is happening in the brain**.

### A3. Human evidence that finasteride changes neuroactive steroids

| Study | Sample | Dose / duration | Finding |
|---|---|---|---|
| Duskova 2010 | 12 men, mean age 29.6 | 1 mg/day, up to 12 months (4, 8, 12 mo sampling; abstract says 4 mo — internally inconsistent) | Progressive fall in DHT, androsterone, epiandrosterone, 3α-diol, **allopregnanolone**, isopregnanolone, DHEA, pregnenolone. **No self-reported depression in any of the 12.** |
| Caruso 2015 | 7 PFS men (mean 38) vs 12 controls | 1–1.25 mg/day; mean use 727 d; median 1635 d off | CSF: PROG↓, DHP↓, THP↓, isopregnanolone↓, DHT↓, PREG↑, T↑, 3α-diol↑. Plasma: PREG↑, DHP↓, THP↓, T↑, 3α-diol↑, 3β-diol↑, E2↑. |
| Melcangi 2017 | 16 PFS men (mean 32) vs 25 controls (14 in CSF) | 1–1.25 mg/day; mean use 1037 d; median 1970 d off | CSF: PREG↓, PROG↓, DHP↓, DHT↓, 17β-E↓, DHEA↑, T↑, 3α-diol↑. Plasma: PREG↑, DHP↓, THP↓, DHEA↑, T↑. 8/16 MDD, 16/16 ED, 4/16 abnormal pudendal SEP. |

**Interpretation:** the biochemical signal is real, dose-dependent, and present in both blood and CSF. But Duskova shows the same biochemical shift can occur without depression, so the neurosteroid drop is **a plausible vulnerability mechanism, not a sufficient cause**. Individual susceptibility (genetics, baseline GABA-A/AR sensitivity, prior mood disorder, brain lateralization per Motofei) likely decides who becomes symptomatic.

### A4. Receptor-level changes and neuroplasticity (animal evidence with human parallels)

- **Giatti 2016 (rat, 3 mg/kg/day × 20 days, then 1 month off):**
  - During treatment: widespread neuroactive-steroid changes in plasma, CSF, and brain regions; **androgen receptor (AR) upregulated in cerebral cortex**; GABA-A **β3 subunit upregulated in cerebellum**.
  - After 1-month withdrawal (drug gone): **AR upregulation persisted in cortex**; DHP increased in cerebellum; plasma DHT decreased; **estrogen receptor α upregulated and ERβ downregulated in cortex**; GABA-A **α4 and β3 mRNA decreased in cortex**.
  - Meaning: the brain can remain in an altered receptor state after the drug clears. This is the cleanest animal evidence for a persistent "receptor imprint."
- **Di Loreto 2014 (human, 8 PFS men vs 11 never-user controls, foreskin biopsy):** nuclear AR density was higher in PFS stromal cells (40.0% vs 23.4%, p=0.023) and epithelial cells (80.6% vs 65.0%, p=0.043); nerve density and vessel-muscle AR were similar; AR-positive stromal cell %/serum T ratio was 2× higher in cases (p=0.001). Supports **local AR upregulation** in genital tissue of PFS men. Small n, case-control.
- **Diviccaro 2019 (rat, 20 d finasteride + 1 mo withdrawal):** after withdrawal, rats showed **depressive-like behavior**, **decreased hippocampal neurogenesis** (fewer pH3+ cells, lower granule-cell density), **increased GFAP+ astrocytes (neuroinflammation)**, and **altered gut microbiota** (Bacteroidetes/Prevotellaceae up during treatment; Ruminococcaceae/Oscillospira/Lachnospira down after withdrawal). Suggests a gut–brain–neuroinflammation axis. No human replication.
- **Diviccaro 2024 (rat corpus cavernosum, 20 d + 1 mo off):** finasteride lowered 5α-R type II in penile tissue, raised T, lowered DHT, **lowered nitric oxide synthase activity and NO₂** (pro-erectile pathway impaired), changed ornithine metabolism, **raised norepinephrine and lowered epinephrine** (consistent with PNMT inhibition). Crucially, **these penile-tissue changes normalized after withdrawal**, while the central changes in Diviccaro 2019 persisted. This fits the human picture: peripheral hormone/DHT changes recover; brain/mood/circuit effects can linger.

### A5. Brain-circuit evidence in living humans (the strongest controlled human data)

**Basaria 2016** (25 symptomatic users, 13 asymptomatic users, 18 never-users; ages 18–50; median 1 mg/day; median use 1.7 y; median 3.5 y since last dose):
- **Hormones and androgen action normal in all groups:** T, DHT, 3α-diol glucuronide, T/DHT ratio, ADT-G/etiocholanolone ratio, AR/SRD5A1/SRD5A2 coding sequences and CAG repeats, skin AR-dependent gene expression, sebum, hair, PSA, hematocrit — all similar.
- Symptomatic men: lower IIEF in all domains, moderate depression (PHQ-9 median 11 vs 1), high negative affect, low positive affect, higher neuroticism, more **subjective** cognitive complaints — but **normal objective cognitive test performance**.
- **fMRI:** erotic vs non-erotic images produced abnormal BOLD activity in hypothalamus, bilateral thalamus, right posterior cingulate (correlating with IIEF), and right mid cingulate/insula/precentral/putamen. Negative vs neutral words produced abnormal activity in **right nucleus accumbens, left pregenual anterior cingulate, right insula, orbitofrontal cortex, posterior cingulate, parahippocampal/fusiform gyrus** correlating with BDI negative-attitude scores.
- **Conclusion:** persistence is not explained by low androgens or continuing peripheral enzyme blockade; it looks like **altered central reward/arousal/affect circuitry**. Cross-sectional, so causality and direction remain open (depression could be primary, alopecia itself could contribute, or shared vulnerability).

### A6. Gene-expression / "epigenetic" evidence: what exists and what does not

- **Giatti 2024 (rat hypothalamus/hippocampus, RNA-seq, n=4/group, 1 mg/rat/day SC × 20 d):**
  - During treatment: **186 differentially expressed genes in hypothalamus** (171 up, 15 down); **19 in hippocampus** (17 up, 2 down). Examples: TTR, DIO2, CLDN1/2, SLC4A5, KCNE2, CROT, HCRT (hypocretin/orexin — sleep), MARCKSL1, VGF, IRF2BPL.
  - One month after stopping: **no individual gene remained significantly differentially expressed**, but **gene-set enrichment persisted**: interferon alpha/gamma response, oxidative phosphorylation, fatty acid metabolism, MYC targets down; WNT/β-catenin signaling up. The authors link these sets to depression, anxiety, memory/attention, and sleep symptoms.
  - **Critical dose caveat:** 1 mg/rat/day in a ~200–225 g rat is **~4.5–5 mg/kg/day**. The human 1 mg dose is ~0.014 mg/kg/day — roughly **300–350× lower**. Even Giatti 2016's 3 mg/kg/day is ~210× the human mg/kg dose. Rodent dosing is not directly comparable due to metabolism/species differences, but these are **pharmacological stress doses**, not human-equivalent exposure. This limits how literally to read the animal "persistence" data.
- **Human skin microarray (cited in Giatti 2024, not in folder):** ~1,446 genes over-expressed and ~2,318 under-expressed in penile skin of PFS patients vs controls. Not a methylation/epigenetic study.
- **Correction/update: there IS one human methylation pilot.** Melcangi et al., *Endocr Connect* 2019 (PMID 31272082), studied 16 PFS men vs 20 age-matched controls: the **SRD5A2 promoter was more frequently methylated in CSF of PFS patients (56.3% vs 7.7%)**; **no promoter methylation was found in blood** in either group; SRD5A1 showed no methylation. Unmethylated controls vs unmethylated PFS patients had higher CSF pregnenolone, DHT and DHP and lower T. Andrological/neurological assessments did not differ between methylated and unmethylated subjects.
  - **How to read it:** a genuine first lead for an epigenetic mechanism in the human CNS, but it is a **single small pilot from the same Italian PFS cohort**, uses CSF cells (not brain tissue), cannot distinguish whether methylation was pre-existing or induced by finasteride, and has not been independently replicated. It is **not** proof of permanent "epigenetic damage."
- **No human study in this evidence base has measured histone modification or chromatin changes, and the methylation data are limited to the single pilot above.** "Epigenetic damage" remains a **hypothesis**, now with one preliminary human observation plus pathway-level animal data; it is not established.

### A7. The gonads and HPA axis — deep version

- **Gonads:** Castro-Magana 1996 (22 men, 16–30, **10 mg/day × 2 years**): T rose 17.2→26.3 nmol/L; DHT fell 1.45→0.38; **testicular volume unchanged**; **basal and GnRH-stimulated LH/FSH unchanged**; **hCG-stimulated T response preserved/increased** (with altered androstenedione/T and E1/E2 ratios interpreted as increased testicular steroidogenic capacity). Melcangi 2017: testicular ultrasound volume normal in all 16 PFS men. Basaria 2016: testis size normal. **Conclusion: no evidence of primary testicular failure or permanent gonadal shutdown; the HPG axis compensates with higher T.**
- **Sperm/semen (Amory 2007, RCT, 99 healthy men, finasteride 5 mg vs dutasteride vs placebo × 1 year):** serum DHT ↓73% with finasteride; **total sperm count −34.3% at 26 wk**, −16.2% at 52 wk, −6.2% at 24 wk after stopping; semen volume −14.5% at 52 wk (not significant); motility −6 to −12% persisted at follow-up; morphology unchanged. Mostly reversible, mild. (5 mg dose.)
- **HPA axis:** Uygur 1998 (48 men, 5 mg × 6 mo): cortisol, aldosterone, prolactin, DHEA unchanged. FDA label: no effect on Cortisol, TSH, T4, lipids, or bone mineral density. **Long-term HPA data in young hair-loss users do not exist; no signal of damage.**
- **What "not shut off" does not mean:** it does not mean no symptoms. It means the persistent-symptom biology is **not** explained by low T or low peripheral DHT — Basaria's key result.

### A8. Emerging mechanism map (what is strong vs speculative)

| Mechanism | Human evidence | Animal evidence | Verdict |
|---|---|---|---|
| Neuroactive steroid depletion (allopregnanolone/DHT) in CNS | Yes: CSF changes in PFS; blood changes on 1 mg | Yes: brain regions, plasma, CSF | **Strong plausibility**, but not sufficient alone (Duskova) |
| Altered sexual-arousal/depression brain circuits (fMRI) | Yes: Basaria 2016 | Indirect | **Strong association**, causality open |
| Androgen-receptor upregulation in genital tissue | Yes: Di Loreto 2014 (n=8) | Yes: cortex AR persists after withdrawal | **Moderate**, small human n |
| GABA-A subunit / ER receptor shifts after withdrawal | No direct human | Yes: Giatti 2016 | **Moderate animal**, unconfirmed human |
| Neurogenesis ↓ / neuroinflammation ↑ / gut microbiome | No direct human | Yes: Diviccaro 2019 | **Speculative for humans** |
| Nitric-oxide / autonomic (PNMT) penile changes | Indirect: 25% abnormal pudendal SEP | Yes: Diviccaro 2024 (reversible) | **Moderate for peripheral**, reversible in rats |
| Epigenetic reprogramming | No methylation data; skin gene-expression differences | Transcriptome pathway persistence (high-dose rats) | **Unproven hypothesis** |
| Gonadal/HPA permanent damage | Controlled evidence against | — | **Not supported** |

---

## PART B — COMPLETE KNOWN SIDE-EFFECT CATALOGUE WITH STATISTICS

How to read the statistics:
- **RCT incidence** = number of people reporting event / number exposed, with a placebo comparator. Best for common short-term effects; under-detects rare, delayed, and psychiatric effects (Belknap 2015: of 34 AGA trials, **none** had adequate safety reporting, 19 partial, 12 inadequate, 3 reported no AEs; 76% evaluated safety ≤1 year; funnel plots showed systematic under-detection of sexual AEs; 56% industry-funded; in a real cohort of 5,704 men prescribed ≤1.25 mg, only 31% would have met the pivotal-trial inclusion criteria and 33% used it >1 year).
- **Relative risk / odds ratio** = meta-analytic comparison.
- **Postmarketing / pharmacovigilance** = voluntary reports; no denominator; cannot give incidence.
- **PFS cohort %** = % of a selected sample who already have persistent symptoms; **not** the risk in users.
- **"Unknown"** = no reliable population estimate.

### B1. Sexual side effects

| Side effect | Statistic | Source | Reversible? | Confidence |
|---|---|---|---|---|
| Any sexual adverse event, 1 mg AGA | **3.8% vs 2.1%** placebo (year 1, n=945 vs 934); another pooling **4.2% vs 2.2%**; label discontinuation due to drug-related AE **1.4% vs 1.6%** (overall AE, not only sexual) | FDA Propecia label; Irwig 2011 | Mostly yes | High |
| Any sexual AE, meta-analysis | **RR 1.66 (95% CI 1.20–2.30)** for finasteride; all 5ARIs RR 1.57 (1.19–2.08) | Lee 2019, 15 RCTs, n=4,495 | Mostly yes | High |
| Any sexual AE, newer systematic review | **1.9–6.7%** finasteride vs **0.9–3.9%** placebo across RCTs | Złotowska 2026 (41 studies) | Mostly yes | Moderate–high |
| Decreased libido, 1 mg | **1.8% vs 1.3%** (label); decreases to ≤0.3%/yr by year 5 in continuers | FDA label | Yes | High |
| Decreased libido, 5 mg BPH | **6.4% vs 3.4%** year 1 (PLESS); **2.6% vs 2.6%** years 2–4; 1-year BPH trial 3.1% vs 1.2% | FDA label; Irwig 2011 | Yes | High |
| Erectile dysfunction, 1 mg | **1.3% vs 0.7%** (label); 1.4% vs 0.9% (pooled RCTs) | FDA label; Irwig 2011 | Yes in most | High |
| Erectile dysfunction, 5 mg | **8.1% vs 3.7%** year 1 (PLESS); **5.1% vs 5.1%** years 2–4; 1-year **6.8% vs 3.2%**; 2-year PROSPECT **15.8% vs 6.3%**; Uygur **22% at 3 mo, 33% at 6 mo** (no placebo, older BPH men) | FDA label; Irwig 2011; Uygur 1998 | Usually | High |
| Ejaculation disorder, 1 mg | **1.2% vs 0.7%** (label); decreases to ≤0.3% by year 5 | FDA label | Yes | High |
| Ejaculation disorder, 5 mg | **0.8% vs 0.1%** year 1 (PLESS); 2.3% vs 0.5% (1-yr BPH); 7.7% vs 1.7% (PROSPECT 2-yr) | FDA label; Irwig 2011 | Yes | High |
| Decreased ejaculate volume | 1 mg: median **−0.3 mL (−11%) vs −8%** placebo at 48 wk; 5 mg: **≈−0.5 mL (−25%)**, reversible. Amory: −14.5% at 52 wk (ns) | FDA label; Amory 2007 | Yes | High |
| Orgasmic dysfunction | 0.4% (1 mg) and 0.5% (5 mg) vs 0.2% placebo in 1-yr trial; postmarketing orgasm disorders persistent | Irwig 2011; FDA label | Usually | Moderate |
| Reduced sperm count / fertility | Total sperm count **−34.3% at 26 wk, −16.2% at 52 wk, −6.2% 24 wk after stopping**; motility −6–12%; morphology unchanged (5 mg) | Amory 2007 RCT | Mostly yes | High (5 mg); low at 1 mg |
| Persistent sexual dysfunction after stopping | Incidence **unknown**. PFS cohorts: Irwig 71 men—94% low libido, 92% ED, 92% low arousal, 69% orgasm problems; Melcangi 16 men—100% ED; Cauci 79 men—87% loss of penile sensitivity, 82% reduced ejaculatory force, 73% reduced volume | Irwig 2011; Melcangi 2017; Cauci 2016 | Often not fully; variable | Association high in selected samples; population rate unknown |
| Testicular pain | In Propecia trials **not different from placebo**; listed as postmarketing AE (voluntary, rare) | FDA label | Usually | Moderate |
| Hematospermia (blood in semen) | Postmarketing only | FDA label | Usually | Low |
| Penile shrinkage / numbness / low penile temperature / reduced force | Self-reported in PFS cohorts: penile flaccidity/wrinkling 68%, reduced penile dimension 66%, low penile temperature 79%, loss of scrotum fullness 68% | Cauci 2016 (selected) | Unknown | Low–moderate (self-report only; no objective measurement) |
| Persistent genital numbness/paresthesia | Caruso 2015: 57% of 7 PFS men; Melcangi table: genital numbness often/always in 11/16 post-finasteride | Caruso 2015; Melcangi 2017 | Unknown | Low–moderate |
| Peripheral neuropathy (pudendal nerve) | **4/16 (25%)** abnormal somatosensory evoked potentials, correlated with severe ED | Melcangi 2017 | Unknown | Moderate (objective but small) |

### B2. Psychiatric / neurological side effects

| Side effect | Statistic | Source | Confidence |
|---|---|---|---|
| Depression | RCT/label: listed as postmarketing AE (frequency unknown). Meta-analysis: pooled **3.33% vs 2.54%**, **OR 2.14 (1.40–3.27)**. Prospective 128 men on 1 mg: BDI and HADS-depression rose significantly by 2 months. Case series: 19/23 (83%) developed moderate–severe depression at 9–19 weeks, resolved 3 d–3 wk after stopping, 2/2 rechallenged relapsed. PFS cohorts: 50% MDD (Melcangi), 75% BDI≥14 vs 10% controls (Irwig 2012, selected) | Pompili 2021; Rahimi-Ardabili 2006; Altomare 2002; Melcangi 2017; Irwig 2012; FDA label | Moderate for a real association; high for selected samples |
| Suicidal ideation / behavior | FDA label postmarketing. Irwig 2012 (selected former users): **44% vs 3%** controls. FAERS disproportionality: **ROR ~19–35** (2019–2024, peaks 2022), 43% of reports aged 18–40, mostly hair loss; serious outcomes disability 18.7%, life-threatening 12.9%, death 7.5% (of reports). These are **signals, not incidence** | FDA label; Irwig 2012; Thaibah 2025 (FAERS) | Signal is real; incidence unknown |
| Anxiety | No consistent RCT increase; HADS anxiety +non-significant in Rahimi-Ardabili; PFS cohorts 20–25%; Altomare cases had marked anxiety | Rahimi-Ardabili 2006; Cauci 2016 | Low–moderate |
| Anhedonia (reduced pleasure/emotion) | 75.9% of 79 PFS men | Cauci 2016 | Selected sample only |
| "Brain fog" / concentration / memory complaints | Subjective complaints common in PFS cohorts (72% lack concentration in Cauci; Melcangi table); **objective cognitive testing was normal** in Basaria 2016 | Cauci 2016; Basaria 2016 | Subjective real; no objective deficit shown |
| Fatigue / asthenia | PFS: 86% chronic fatigue (Caruso n=7); 27% in Irwig cohort | Caruso 2015; Irwig 2011 | Selected samples; not elevated in RCTs |
| Headache / dizziness / sleep problems | Postmarketing/self-report; not a consistent RCT signal | FDA label; PFS cohorts | Low |
| Tremors, muscle spasms, paresthesia, photophobia | Self-reported in PFS (tremors 57% in Caruso n=7; muscle spasms 38%, paresthesia etc. in Melcangi table) | Caruso 2015; Melcangi 2017 | Low |

### B3. Breast / endocrine / metabolic

| Side effect | Statistic | Source | Confidence |
|---|---|---|---|
| Gynecomastia / breast enlargement | 1 mg AGA: "not different from placebo" in trials; postmarketing. 5 mg PLESS: **0.5% vs 0.1%** year 1, **1.8% vs 1.1%** years 2–4. Cauci PFS cohort: 10.1% self-reported. Case report of **persistent gynecomastia after 1 month of 1 mg**, unchanged at 5 months, required surgery; authors note only 8 low-dose cases reported since 1997 → likely underreported | FDA label; Cauci 2016; Farkas 2024 | Moderate |
| Breast tenderness | 5 mg: **0.4% vs 0.1%** year 1, **0.7% vs 0.3%** years 2–4 | FDA label | High |
| Male breast cancer | Rare. PCPT: 1 vs 1; MTOPS: 4 finasteride vs 0; PLESS: 0 vs 2. FDA label lists male breast cancer as postmarketing AE; causal link unknown | FDA label | Rare; relationship uncertain |
| Testosterone / estradiol | Mean **+15% each**, remaining within normal range | FDA label | High |
| LH / FSH / prolactin | No clinically meaningful change; GnRH response unchanged | FDA label; Castro-Magana 1996 | High |
| Cortisol / aldosterone / DHEA (HPA/adrenal) | No significant change at 6 mo, 5 mg | Uygur 1998 | Moderate |
| Thyroid (TSH, T4), lipids, bone mineral density | No effect | FDA label | High |
| Weight gain (>2 kg) | 48.1% self-reported in PFS cohort | Cauci 2016 | Low (no control) |
| Muscle loss / weakness / cramps / stiffness | 51.9% muscle tone/mass loss, 38% rigidity in PFS cohort; 43% stiffness/cramps, 57% tremors, 86% joint/muscle ache in 7 PFS men | Cauci 2016; Caruso 2015 | Low (self-report, no control; not in RCTs) |

### B4. Prostate-related effects (particularly relevant if used long-term in men >40)

| Effect | Statistic | Source |
|---|---|---|
| PSA reduction | ~**50%** at 5 mg within 6 months; at 1 mg, mean 0.7→0.5 ng/mL at 12 months (men 18–41) | FDA label |
| High-grade prostate cancer (Gleason 8–10) | PCPT (5 mg, men ≥55, 7 yr): **1.8% vs 1.1%** placebo. Dutasteride trial: 1% vs 0.5% | FDA label |
| Prostate shrinkage / BPH symptom relief | Clinical benefit (not a side effect); reduces prostate volume and PSA | FDA label; Uygur 1998 |
| Interpretive caveat | PSA must be doubled after ≥6 months on 5ARIs for cancer screening; any confirmed rise from nadir warrants evaluation | FDA label |

### B5. Hypersensitivity and rare/postmarketing

- **Hypersensitivity:** rash, pruritus, urticaria, angioedema (lips, tongue, throat, face). Postmarketing (rare). PLESS rash 0.5% vs 0.2% year 1. Can be serious (angioedema) → stop and seek care.
- **Persistent post-discontinuation sexual dysfunction** including ED, libido, ejaculation, and orgasm disorders — FDA postmarketing.
- **Male infertility / poor seminal quality** — postmarketing; improvement reported after stopping.
- **Depression, suicidal ideation and behavior** — FDA postmarketing.
- **Male breast cancer** — FDA postmarketing; causal relationship unknown.
- **Testicular pain, hematospermia** — FDA postmarketing.
- **Nocturnal? / others** — case reports exist for gynecomastia, myopathy, pancreatitis, hepatitis, but causality is unestablished and they are not in the core label; treat as rare/anecdotal.

### B6. Special populations / exposure risks

- **Pregnant women / male fetus:** Category X. Finasteride can cause abnormal male genital development (hypospadias in rats, 3.6–100% at high maternal doses). Do not handle **crushed or broken** tablets while pregnant; intact coated tablets are safe to handle.
- **Semen exposure to a pregnant partner:** 60% of semen samples had undetectable finasteride (<0.2 ng/mL); mean 0.26 ng/mL, max 1.52 ng/mL; estimated vaginal exposure ≤7.6 ng/day, ~650× below the 5 µg dose that had no effect on male DHT. Label still mentions semen as a potential (theoretical) exposure route.
- **Liver:** extensively metabolized by **CYP3A4**; liver disease may alter levels. No dose adjustment studied for hair-loss dose.
- **Children/adolescents:** not indicated; effects on growth/puberty not established.
- **Women:** not indicated for AGA in the US (some evidence of off-label use in FPHL; sexual AEs not consistently reported).

### B7. Direct comparison: 0.25–0.5 mg/day vs 1 mg/day (the number that matters most for you)

Drake 1999 (N=249, 42 days) measured scalp and serum DHT at steady state:

| Daily dose | Scalp DHT reduction | Serum DHT reduction |
|---|---|---|
| Placebo | 13.0% | — |
| 0.01 mg | 14.9% | — |
| 0.05 mg | 61.6% | 49.5% |
| **0.2 mg** | **56.5%** | **68.6%** |
| **1 mg** | **64.1%** | **71.4%** |
| 5 mg | 69.4% | 72.2% |

**Key implication, and a correction to the earlier report:** DHT suppression is already near-maximal at **0.2 mg/day** (serum 68.6% vs 71.4% at 1 mg; scalp ~56–62% across 0.05–0.2 mg vs 64% at 1 mg). Moving from 1 mg to 0.25–0.5 mg is therefore **not expected to substantially reduce systemic or scalp DHT suppression** — it is not a meaningfully "safer" biochemical dose in terms of the 5α-reductase pathway. Roberts 1999 found 0.2 mg/day or higher effective, with 1 and 5 mg similar and superior to lower doses; 0.01 mg ≈ placebo. So 0.25–0.5 mg likely gives **most of the hair benefit and most of the DHT/neurosteroid lowering** of 1 mg. Any advantage of a lower dose is likely small and unproven, except possibly for tolerability/GI-type effects or if idiosyncratic dose-dependent toxicity exists. **There are no long-term safety data at 0.25–0.5 mg.**

---

## PART C — CRITICAL APPRAISAL: HOW MUCH WEIGHT EACH "STATISTIC" DESERVES

1. **RCT sexual-AE rates are probably real but undercounted.** They are consistent across many trials (about 4% vs 2% at 1 mg), but Belknap 2015 showed inadequate safety reporting, short follow-up, and bias toward lower odds ratios. True short-term rate is probably somewhat above 4%.
2. **PFS-cohort percentages are not risk rates.** "87% loss of penile sensitivity" means 87% of 79 men who already sought help for persistent symptoms — not 87% of users. No denominator exists. The same applies to "44% suicidal thoughts" (61 selected men vs 29 controls).
3. **FAERS ROR values are signals, not relative risk.** Reporting odds ratios of 20–35 for suicidality reflect reporting patterns and publicity (note the peaks in 2019/2021/2022 around media/legal attention), not that finasteride multiplies suicide risk 30-fold. They do, however, show that the signal is not confined to one small clinic.
4. **Meta-analytic depression OR ~2.14 and sexual RR ~1.66 are the best relative estimates** in ordinary users; absolute risks remain small (a few percent for sexual AEs; depression absolute increase ~1 percentage point in pooled data).
5. **"Nocebo" is a real contributor but not the whole story.** Motofei 2012 showed reported sexual function changed in opposite directions depending on handedness after patients were told about possible effects; Basaria's group discusses nocebo. Yet objective group differences in CSF neurosteroids, AR staining, pudendal SEPs, and fMRI cannot be explained by expectation alone. Both are true: expectation inflates reporting; biology exists in a susceptible subset.
6. **Reverse causation / confounding in PFS studies:** depression and sexual dysfunction are more common in men with hair loss even before treatment; PFS studies excluded prior depression by self-report/retrospective questionnaire; and some used no asymptomatic-user control. Basaria included asymptomatic users and never-users, which strengthens the brain-circuit finding but still cannot establish causality.
7. **The animal literature uses very high doses** (Giatti 2024 ≈ 300× human mg/kg; Soggiu 100 mg/kg IP). It is valuable for mechanism but not for human risk estimation.
8. **The "epigenetic" claim is ahead of the data.** No human methylation/histone study exists. The honest statement is: "persistent pathway-level changes in gene expression have been shown in rat brain at high doses, and persistent symptoms/receptor changes occur in some humans; whether this is epigenetic in humans is unknown."

---

## PART D — REVISED BOTTOM LINE FOR A LIFELONG 0.25–0.5 mg PLAN

- **Hair benefit:** 0.25–0.5 mg/day is very likely near-maximal for hair (0.2 mg already saturates scalp DHT suppression and was effective in dose-ranging studies).
- **Biochemical exposure:** because 0.2 mg already achieves ~69% serum DHT suppression (vs 71% at 1 mg), 0.25–0.5 mg will **not** meaningfully spare you the 5α-reductase/neurosteroid effects. If you are in the susceptible minority, the same mechanism is engaged at this dose.
- **Common side effects:** short-term sexual AE risk at 0.25–0.5 mg is plausibly similar to, or only slightly below, the 1 mg rate (~4% vs ~2% placebo), because DHT suppression is similar. There are no direct low-dose incidence data.
- **Rare persistent effects:** unquantified at any dose. The biology suggests a susceptible-subgroup phenomenon rather than a dose-threshold phenomenon, though this is unproven.
- **What is NOT a realistic risk:** permanent testicular failure, permanent low testosterone, permanent HPA-axis destruction. Controlled data argue against these.
- **What remains genuinely uncertain:** whether brain/mood/cognitive changes persist in some users, how often, whether they resolve, and whether any dose lower than ~0.2 mg (e.g., every-other-day or 0.05–0.1 mg) would reduce systemic exposure enough to matter — but doses below ~0.2 mg lose hair efficacy in dose-ranging data.

**Practical risk-reduction that actually follows from the data:**
1. Establish baseline mood, sexual function, and (optionally) T/DHT/LH/FSH before starting.
2. Decide in advance on a **stop rule**: new persistent low mood/anhedonia, loss of morning erections/genital sensitivity, or clear cognitive change temporally linked to the drug → stop and reassess rather than push through for months/years.
3. Screen for personal/family history of depression, anxiety, suicidality, or prior sexual dysfunction; these are the strongest plausible vulnerability markers and were excluded from PFS cohorts.
4. Do not assume a lower dose removes the biological exposure — Drake 1999 says otherwise.
5. Reassess the "for life" decision at 6–12 months rather than committing in advance.
6. If prostate cancer screening matters later in life, remember PSA is halved by finasteride.

---

## PART E — THE LIVER: WHY LIVER TESTS ARE REQUESTED, AND WHAT FINASTERIDE DOES TO IT

### E1. Why a doctor may order "liver tests" (LFTs: ALT, AST, ALP, bilirubin, albumin) before starting finasteride

There are three separate reasons, and only one is about finasteride being directly toxic:

1. **Pharmacokinetic / metabolic reason (the main one).** Finasteride is **extensively metabolized by the liver**, primarily by **CYP3A4**; it has high first-pass hepatic extraction and is eliminated as inactive metabolites in bile and urine. The official FDA label therefore says: **"Caution should be exercised in the administration of PROPECIA in those patients with liver function abnormalities, as finasteride is metabolized extensively in the liver."** Because the effect of hepatic impairment on finasteride's metabolism is not well characterized (the 1996 pharmacokinetic review by Steiner explicitly states "the effect of hepatic dysfunction on the metabolism of finasteride is unknown"), a clinician checks baseline liver function to know whether to use standard dosing, avoid the drug, or monitor.
2. **General prescribing safety / baseline.** Many men seeking hair-loss treatment also take other drugs, drink alcohol, have fatty liver disease (MASLD), or use supplements; a baseline panel establishes a reference so that later abnormalities can be attributed correctly. It also screens for undiagnosed liver disease before committing to a long-term daily drug.
3. **Theoretical/rare drug-induced liver injury (DILI) monitoring.** Although finasteride is not a classic hepatotoxin, it is in the same family (5α-reductase inhibitors) that can cause **transient aminotransferase elevations**. Baseline and occasional monitoring is prudent, especially if symptoms occur.

Importantly: **A liver test is not required by the FDA label as a mandatory before-start test for finasteride** — the label only advises caution in hepatic impairment. Clinicians differ; some order baseline LFTs routinely as part of a general work-up, some do not. So if your doctor asks for LFTs, it may be routine practice rather than a specific finasteride-mandated test.

### E2. What the official toxicology data actually say

**NIH LiverTox (the reference database on drug-induced liver injury), Finasteride monograph (2018):**
- Finasteride is **associated with a low rate (<1%) of transient serum aminotransferase elevations** during chronic therapy.
- These elevations are **usually mild-to-moderate, self-limited**, and **rarely require dose modification or discontinuation**.
- **Finasteride "has yet to be linked to instances of clinically apparent, acute liver injury"** — i.e., no convincing case of serious clinical DILI has been established.
- The companion LiverTox entry for the 5α-reductase inhibitor class repeats: neither finasteride nor dutasteride has been linked to clinically apparent acute liver injury; low rate (<1%) of mild, self-limited enzyme elevations.

**FDA labels (Propecia 1 mg and Proscar 5 mg):**
- "Caution should be exercised in patients with liver function abnormalities, as finasteride is metabolized extensively in the liver."
- Liver enzyme abnormalities are **not** listed among the common (≥1%) adverse reactions in the pivotal trials.
- Hepatic impairment has not been formally studied for dose adjustment.
- No boxed warning for hepatotoxicity.

**Clinical trial / review data:**
- The dermatology/urology reviews (e.g., Dhurat 2020) describe finasteride's safety profile concerning hepatotoxicity as comparable to dutasteride's and not a major concern at therapeutic doses.
- No signal of clinically important liver injury emerged in the large hair-loss or BPH trial programs.

### E3. Isolated case reports and animal findings (must be reported, but weigh them correctly)

- **Case report:** Martínez de Guzmán & Martínez-Crespo, "Finasteride-induced hepatitis," *Farm Hosp* 2006;30(6):385 (Spanish; single case report, only the title/abstract-level record is indexed). This is the kind of isolated report that exists but is **not** sufficient to establish causation or incidence; LiverTox, which reviews such reports systematically, still concludes there is no established clinically apparent acute liver injury.
- **No large case series or controlled study** in humans demonstrates finasteride causing acute hepatitis, cholestatic liver injury, or liver failure. If a patient on finasteride develops jaundice, dark urine, pale stools, right-upper-quadrant pain, or marked fatigue, standard practice is to stop the drug and work up other causes (viral hepatitis, alcohol, other drugs, gallstones) because finasteride is a rare/unproven cause.
- **Rodent transgenerational findings (speculative, high-dose, not human):** two rat studies from one group (Rzeszotek 2022, *Biomedicines*; Kur 2021, *Int J Mol Sci*) reported that **male offspring of finasteride-treated male rats** (paternal exposure) showed hyperglycaemia, elevated hepatic glycogen, altered hepatic GLUT2/insulin-receptor/androgen-receptor expression, and liver steatosis. These are animal, transgenerational, mechanistic findings at non-human-equivalent dosing; they have **not** been replicated in humans and should be treated as hypothesis-generating research, not as an established human liver risk for a man taking finasteride.
- **Androgen-receptor biology in liver:** hepatocytes express AR, and androgens influence hepatic glucose/glycogen metabolism and antioxidant enzymes; this is the biological rationale behind the rat studies. It does not demonstrate human liver damage from therapeutic finasteride.

### E4. Bottom line for you

| Question | Answer from current evidence |
|---|---|
| Does finasteride commonly damage the liver? | **No.** Clinically important liver injury is not established; LiverTox says no linked instances of clinically apparent acute liver injury. |
| Can it raise liver enzymes? | **Yes, uncommonly (<1%).** Usually mild, transient, self-limited; rarely needs stopping. |
| Why do doctors check LFTs? | Mainly because finasteride is **hepatically metabolized via CYP3A4**, to establish a baseline and exercise caution in liver disease — not because finasteride is a known hepatotoxin. Baseline LFTs are prudent, not strictly mandated by the label for healthy men. |
| Who should be more careful? | Men with known liver disease (hepatitis B/C, cirrhosis, fatty liver with abnormal LFTs), heavy alcohol use, or concurrent hepatotoxic drugs — because metabolism may be altered and baseline abnormalities confuse monitoring. |
| What symptoms warrant stopping and urgent review? | Jaundice (yellow eyes/skin), dark urine, pale stools, severe right-upper-abdominal pain, unexplained nausea/vomiting or marked fatigue. These are not expected from finasteride and need a proper work-up. |
| Is there a "liver damage" side effect I should worry about with lifelong 0.25–0.5 mg? | The risk is **very low based on current data**; there are no long-term low-dose liver safety studies, but there is also no signal of hepatotoxicity at standard doses. A baseline LFT and occasional monitoring (e.g., if symptoms or other liver risk factors) is reasonable. |

---

## PART F — "IMPOTENCE AND CASTRATION AFTER PROLONGED OR PARTIAL USE"

**Definitions matter.** Impotence = erectile dysfunction (a symptom). Castration = ablation of testicular function (surgical, or "chemical" with drugs that suppress testosterone or block the androgen receptor). Finasteride does neither: it inhibits 5α-reductase, lowers DHT, raises testosterone ~10–15%, and leaves LH/FSH and testicular volume essentially unchanged.

| Claim | Evidence | Verdict |
|---|---|---|
| **Testicular atrophy / castration** | Testis volume normal in PFS (Melcangi 2017) and users/controls (Basaria 2016); 10 mg/day × 2 yr in young men (Castro-Magana 1996) preserved testis volume, LH/FSH, GnRH and hCG responses; rat 2 mg/kg × 10 mo had no testis weight/spermatogenesis effect (Rhoden 2002). High-dose mice (5 mg/kg) show seminiferous vacuolization (Santana 2025); paternal rat/mouse transgenerational testis/metabolic changes reported (Kur 2021, Rzeszotek 2022, 2026). | **Not supported in humans.** Animal high-dose/transgenerational data exist but are not human castration. |
| **Chemical castration (T shutdown)** | Testosterone rises ~10–15% (label; Castro-Magana; Uygur; PFS cohorts show normal/high T); LH/FSH unchanged; no androgen deficiency in Basaria. | **False.** DHT reduction ≠ testosterone ablation. 5ARI is not a GnRH analog/antiandrogen. |
| **Permanent infertility** | 1 mg: no significant sperm effect (Overstreet 1999); 5 mg: reversible sperm-count decrease (Amory 2007); rare case reports of azoospermia/severe oligospermia improving after stopping (Liu 2008, n=2). | **Rare and usually reversible.** |
| **Impotence (ED)** | RCT: 1 mg ED 1.3% vs 0.7% (year 1); 5 mg 8.1% vs 3.7% (year 1), 15.8% vs 6.3% at 2 yr (PROSPECT); meta OR ~1.47. Persistent ED reported in selected PFS cohorts and FDA postmarketing. PCPT 2026 (older, 5 mg, claims) found no PFS signal; 2026 J Clin Med selected cohort found ED stable over 6 mo after stopping. | **Real but usually reversible; a minority reports persistence; population rate unknown.** |
| **"Prolonged use" increases risk** | Label: sexual AE incidence decreases with duration (≤0.3%/yr by year 5); PLESS years 2–4 no significant difference; PCPT 20-yr no signal. PFS cohorts mostly months–years, selected; 2026 cross-sectional found cumulative exposure associated with worse scores (no causality). | **Not established.** |
| **"Partial/intermittent use" is safer** | Symptoms reported after ≥7 days (Basaria entry criterion) and after ~1 month (gynecomastia case). 0.2 mg/day already near-maximal DHT suppression; 5α-R inhibition is irreversible with slow enzyme turnover. No low-dose/intermittent long-term safety data. | **Cannot be assumed safer; no incidence data.** |

**Why "castration" is said:** colloquial misuse of "chemical castration" for any antiandrogen; overlap of PFS symptoms with hypogonadism (but T is normal); naive extrapolation from high-dose rodent testis toxicology; forum/litigation amplification; and reinterpretation of genuine genital numbness/penile vascular/nerve findings as "castration."

**See also:** the Evidence Audit §6 and §7 for the full claim-by-claim analysis and outlier context.

---

## Quick reference: the full side-effect list (alphabetical)

- Anhedonia (PFS reports)
- Angioedema / facial-lip-tongue-throat swelling (rare, postmarketing)
- Anxiety (reported; weak controlled signal)
- Brain fog / concentration and memory complaints (subjective; objective cognition normal in controlled testing)
- Breast cancer, male (rare; postmarketing; causality unknown)
- Breast tenderness / enlargement / gynecomastia
- Decreased ejaculate volume / watery semen
- Decreased libido
- Depression
- Dizziness / headache / fatigue (postmarketing/self-report; not consistent in RCTs)
- Erectile dysfunction
- Ejaculation disorder
- Hematospermia
- High-grade prostate cancer (5 mg, prevention setting)
- Hypersensitivity: rash, pruritus, urticaria, angioedema
- Infertility / poor semen quality (rare, usually reversible)
- Muscle cramps/stiffness, muscle loss, tremors, paresthesia, peripheral neuropathy (case series/PFS; small objective evidence for pudendal neuropathy)
- Orgasm disorder
- Penile numbness / reduced sensitivity / reduced ejaculate force / lower penile temperature / penile shrinkage (PFS self-report)
- Persistent sexual dysfunction after discontinuation
- PSA reduction (expected pharmacodynamic effect; affects screening)
- Suicidal ideation and behavior
- Testicular pain
- Transient serum aminotransferase (liver enzyme) elevations (<1%, usually mild/self-limited)
- Weight gain (PFS self-report)

---

## Sources added in this deep dive
- FDA Propecia (finasteride 1 mg) and Proscar (finasteride 5 mg) prescribing information (openFDA label).
- Drake L et al. J Am Acad Dermatol 1999;41(4):550-4 — dose-ranging scalp/serum DHT.
- Roberts JL et al. J Am Acad Dermatol 1999;41(4):555-63 — dose-ranging hair efficacy.
- Belknap SM et al. JAMA Dermatol 2015;151(6):600-6 — trial safety-reporting meta-analysis.
- Irwig MS. J Clin Psychiatry 2012;73(9):1220-3 — depression/suicidality in former users.
- Rahimi-Ardabili B et al. BMC Clin Pharmacol 2006;6:7 — prospective depression study.
- Lee S et al. Acta Derm Venereol 2019;99(1):12-17 — sexual AE meta-analysis.
- Pompili M et al. J Clin Psychopharmacol 2021;41(3):304-9 — depression meta-analysis.
- Amory JK et al. J Clin Endocrinol Metab 2007;92(5):1659-65 — semen/hormones RCT.
- Di Loreto C et al. PLoS One 2014;9(6):e100237 — AR in PFS prepuce.
- Giatti S et al. Neuroendocrinology 2016;103(6):746-57 — rat brain receptor changes after withdrawal.
- Diviccaro S et al. Psychoneuroendocrinology 2019;99:206-15 — rat neurogenesis/neuroinflammation/gut.
- Diviccaro S et al. Andrology 2024;12(3):674-81 — rat corpus cavernosum NOS/autonomic changes.
- Soggiu A et al. Psychoneuroendocrinology 2016;74:387-96 — nucleus accumbens proteomics.
- Złotowska A et al. Front Med 2026;13:1787706 — systematic review of sexual AEs.
- Thaibah HA et al. Pharmaceuticals 2025;18(7):957 — FAERS suicidality signals.
- Farkas HS et al. JCEM Case Rep 2024;2(5):luae050 — persistent gynecomastia after low-dose short-term use.
- Till C et al. Urology 2026 (PMID 42628582) — PCPT Medicare linkage, 267,983 person-years, no PFS signal for 22 conditions.
- Unger JM et al. J Natl Cancer Inst 2016 (PMID 27565902) — PCPT long-term, depression HR 1.10.
- Fraenza F et al. Front Urol 2026 (PMID 42890027) — meta-analysis of observational studies, suicide/neuropsychiatric HR 1.07 (null).
- Nguyen MH et al. Postgrad Med 2026 (PMID 41725117) — depression meta-analysis, comparator-dependent (non-drug HR 1.61; alpha-blocker 0.89).
- Melcangi RC et al. Endocr Connect 2019 (PMID 31272082) — SRD5A2 promoter methylation in CSF of PFS patients (pilot).
- Howell S et al. J Sex Med 2021 (PMID 34247957) — differential gene expression in penile skin of PFS patients.
- Khera M et al. Transl Androl Urol 2020 (PMID 32676403) — penile vascular abnormalities in PFS.
- Borgo F et al. J Endocrinol Invest 2021 (PMID 32951160) — gut microbiota pilot in PFS.
- Overstreet JW et al. J Urol 1999 (PMID 10492183) — 1 mg for 48 wk did not affect spermatogenesis/semen production.
- See the Evidence Audit for outlier analysis and full trustworthiness scorecard.
- Leliefeld HHJ et al. Int J Impot Res 2025;37(6):414-21 — PFS mechanisms review.
- Traish AM et al. Rev Endocr Metab Disord 2015;16(3):177-98 — 5ARI adverse effects review.
- LiverTox (NIDDK/NIH): Finasteride monograph (2018, PMID 31643642) and Alpha Reductase Inhibitors (PMID 31644067).
- Martínez de Guzmán M, Martínez-Crespo JJ. Finasteride-induced hepatitis. Farm Hosp 2006;30(6):385 (PMID 17298197).
- Steiner JF. Clinical pharmacokinetics and pharmacodynamics of finasteride. Clin Pharmacokinet 1996;30(1):16-27.
- Rzeszotek S et al. Biomedicines 2022;10(11):2725; Kur P et al. Int J Mol Sci 2021;22(3):1242 (rat transgenerational liver findings).
- Dhurat R et al. Dermatol Ther 2020;33(3):e13379 — 5ARI review.
