# KPIs for Physicians in Surgical, Procedural and Acute-Care Hospital Specialties

Scope: general surgery, orthopedics/trauma, neurosurgery, cardiac/vascular surgery, urology, ENT, ophthalmology, OB/GYN, anesthesiology, ICU, emergency medicine, radiology, pathology, dentistry/maxillofacial. Written for a middle-income hospital setting (Mongolia), as of Nov 2026.

**How to read these notes.** Every KPI row has a "Src status" marker:
- **V**: the figure or definition was confirmed in search results during this session, with the URL given.
- **B**: a standard definition taken from background knowledge of widely used measure sets. The URL is the canonical home page for that body or measure, but the exact figure was **not re-fetched in this session**. The report writer should mark these as "commonly cited" or verify them before quoting the numbers as fact.

Type codes: S = structure, P = process, O = outcome, E = efficiency, PX = patient experience.

---

## 1. Cross-cutting surgical outcome and OR-efficiency KPIs (all surgical specialties)

### Takeaway
A core set of about 10 measures can be shared by every surgical department and then risk-stratified per surgeon. Clinical measures: SSI, unplanned return to OR, 30-day mortality, 30-day readmission, WHO checklist compliance, antibiotic timing and VTE prophylaxis. Efficiency measures: first-case on-time start, OR utilization and same-day cancellation. WHO supplies the safety-process standards (checklist; antibiotic within 120 min before incision). ACS NSQIP supplies risk-adjusted outcome benchmarks (observed/expected), but publishes no simple national target. OR-efficiency targets such as 80–90% on-time starts, 80% utilization and <5% cancellations are industry conventions, not formal standards.

### Cited Findings

**Clinical safety and outcomes**
- **WHO Surgical Safety Checklist compliance** (P). Numerator: operations where all three phases (Sign-in, Time-out, Sign-out) were fully completed. Denominator: all operations, audited by direct observation or record review. Target: 100%. In the 2009 Haynes NEJM 8-hospital study (which included low- and middle-income sites), inpatient deaths after major surgery fell from 1.5% to 0.8% (>40%) after checklist introduction — [WHO Safe Surgery FAQ](https://www.who.int/news-room/questions-and-answers/item/safe-surgery-saves-lives-frequently-asked-questions); [Harvard Gazette](https://news.harvard.edu/gazette/story/2009/01/surgical-safety-checklist-drops-deaths-and-complications-by-more-than-one-third/). **V**
  - Benefit is larger when the checklist is completed in full rather than partly — [PMC review](https://pmc.ncbi.nlm.nih.gov/articles/PMC6032919). **V**
  - Contested: mandatory roll-out in Ontario (NEJM 2014) showed no mortality reduction. Haynes and Gawande cite a 39% mortality drop with mandatory implementation in Scotland — [BMJ debate](https://www.bmj.com/content/bmj/366/bmj.l4700.full.pdf); [AHRQ PSNet](https://psnet.ahrq.gov/issue/surgical-safety-checklist-reduce-morbidity-and-mortality-global-population). **V**
- **Prophylactic antibiotic timing** (P). Numerator: cases where IV surgical antibiotic prophylaxis (SAP) started within 120 min before incision (closer to incision for short half-life drugs). Denominator: cases where SAP is indicated. WHO 2016 Global SSI Guidelines: give it within 120 min. All studies showed higher SSI risk when SAP was given >120 min before incision, and 0–60 min was not clearly better than 60–120 min — [WHO SSI guideline (NCBI Bookshelf NBK401132)](https://ncbi.nlm.nih.gov/books/NBK401132/pdf/Bookshelf_NBK401132.pdf); [PMC8743832 timing review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8743832/). **V**
  - The US legacy SCIP-Inf-1 measure used a ≤60 min window (≤120 min for vancomycin/fluoroquinolones) — background; [MPOG QI report referencing SCIP](https://mpog.org/files/meetings/archive/2014/qireport7.8.2014.html). **B**
- **Antibiotic discontinuation / no prolonged prophylaxis** (P). Numerator: cases where SAP was not continued after the end of surgery. Denominator: clean and clean-contaminated cases. WHO recommends against prolonging SAP after surgery — [CIDRAP on WHO guideline](https://www.cidrap.umn.edu/healthcare-associated-infections/who-guidance-says-no-routine-post-surgery-antibiotics). **V** (Strong antimicrobial-stewardship value for Mongolia.)
- **Surgical site infection (SSI) rate** (O). Numerator: SSIs within 30 days, or 90 days for implant procedures, using CDC/NHSN criteria. Denominator: operations, stratified by wound class or NHSN procedure category. Report as a raw % or as a SIR (observed/expected). An NSQIP 2024 benchmark table (653 sites) showed one hospital's SSI at 9.22% observed vs 9.28% expected — [PMC10192014 table](https://pmc.ncbi.nlm.nih.gov/articles/PMC10192014/table/T2). **V** (single-hospital report vs NSQIP expected; not a national average)
  - In one US academic centre, SSI occurred in 10% of 3,663 inpatient general surgery patients — [JAMA Surgery](https://jamanetwork.com/journals/jamasurgery/fullarticle/1838299). **V**
  - NHSN definitions: [CDC NHSN PSC Manual ch. 9](https://www.cdc.gov/nhsn/pdfs/pscmanual/9pscssicurrent.pdf). **B**
- **Unplanned return to OR within 30 days** (O). Numerator: unplanned reoperations within 30 days of the index operation. Denominator: all index operations. NSQIP 2024 table: 4.28% observed vs 5.32% expected — [PMC10192014](https://pmc.ncbi.nlm.nih.gov/articles/PMC10192014/table/T2). **V**
  - In an NSQIP orthopaedic cohort, the overall 30-day reoperation rate was 1.33% — [J Orthop Surg Res 2024](https://josr-online.biomedcentral.com/articles/10.1186/s13018-024-04814-9). **V**
- **30-day postoperative mortality / perioperative mortality rate (POMR)** (O). Numerator: deaths within 30 days, or in-hospital, after surgery. Denominator: operations. Stratify by ASA class and elective vs emergency. POMR is one of the six Lancet Commission on Global Surgery indicators and suits LMIC hospitals — [Lancet Commission on Global Surgery](https://www.lancetglobalsurgery.org/). **B**
- **30-day unplanned readmission** (O). Numerator: unplanned readmissions within 30 days. Denominator: surgical discharges. The commonest reasons in NSQIP were SSI, ileus and obstruction — [PubMed 25647204](https://pubmed.ncbi.nlm.nih.gov/25647204/). **V**
- **VTE prophylaxis compliance** (P). Numerator: at-risk surgical patients who received appropriate mechanical and/or pharmacological prophylaxis per a documented risk assessment (e.g., Caprini). Denominator: eligible surgical admissions. Target ≥95%. **B** — e.g., NICE NG89 [NICE VTE guideline](https://www.nice.org.uk/guidance/ng89). Also the outcome measure: postoperative DVT/PE within 30 days per 1,000 operations. **B**
- **ERAS protocol compliance** (P). Numerator: ERAS elements delivered. Denominator: applicable elements, per patient, aggregated. ERAS Society audit data link ≥70% compliance with better outcomes — [ERAS Society](https://erassociety.org/). **B**

**OR efficiency**
- **First-case on-time start (FCOTS)** (E). Numerator: first cases where the patient is in the room, or incision is made, by the scheduled time (a grace period of 5–15 min is often allowed). Denominator: all first cases. Hospitals report 80–90%+ — [AORN](https://www.aorn.org/syntegrity/resources/blogs/the-6-most-important-operating-room-efficiency-metrics-and-what-they-reveal-about-your-or); [Becker's](https://beckershospitalreview.com/patient-flow/5-key-indices-for-a-high-performing-or.html). **V** (industry, not a formal standard)
- **OR / block utilization** (E). Numerator: in-room time used, including turnover. Denominator: allocated (staffed) OR time. The "80/80" convention means 80% of OR time is blocked with 80% block utilization — [Becker's](https://www.beckershospitalreview.com/uncategorized/5-key-indices-for-a-high-performing-or/). **V**
- **Same-day cancellation rate** (E). Numerator: scheduled elective cases cancelled on the day of surgery, split into patient, facility and surgeon reasons. Denominator: scheduled elective cases. A pilot at an Ethiopian tertiary centre (relevant LMIC comparator) defined >5% as high and found 35.8%, driven by late starts and poor pre-op preparation — [PMC8742370](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8742370/). **V**
- **Turnover time** (E). Measured from patient out to next patient in. A 10-minute turnover has "long been held" a reasonable goal, though many hospitals use 20–30 min — [AORN](https://aorn.org/outpatient-surgery/article/2013-October-how-do-you-measure-up). **V**

### Inferences
- For individual surgeon appraisal, use risk-stratified rates such as SSI by wound class and mortality by ASA and emergency status, with funnel plots. Raw rates across surgeons with different case mix are misleading.
- Mongolian hospitals can measure process KPIs from the OR log and anaesthesia chart without a registry. Examples: checklist compliance, antibiotic timing, FCOTS and cancellations. Outcome KPIs such as SSI and returns to OR need 30-day post-discharge follow-up, by phone or an outpatient visit.

### Gaps
- No public ACS NSQIP national raw-average SSI or reoperation rates were retrieved. NSQIP reports only to participants, as risk-adjusted O/E ratios.
- No formal national standards for FCOTS, utilization or cancellations were found. The figures above are industry conventions.

---

## 2. Specialty KPI lists — surgical specialties

### Takeaway
Each surgical specialty should use the cross-cutting set from section 1 plus 4–6 procedure-specific "tracer" outcomes. Examples: anastomotic leak (general surgery), hip-fracture time-to-surgery (orthopaedics), PCR rate (cataract), post-tonsillectomy haemorrhage (ENT). The best-documented public benchmarks come from UK national audits: RCOphth NOD, the National Prospective Tonsillectomy Audit and the National Hip Fracture Database.

### Cited Findings

#### 2.1 General surgery (10 KPIs)
| # | KPI | Definition (num/den) | Type | Benchmark | Source | Status |
|---|---|---|---|---|---|---|
| 1 | SSI rate by wound class | SSIs within 30 d / operations per class | O | NSQIP O/E; example 9.2% obs vs 9.3% exp | [PMC10192014](https://pmc.ncbi.nlm.nih.gov/articles/PMC10192014/table/T2) | V |
| 2 | Unplanned return to OR, 30 d | Reoperations / operations | O | example 4.3% obs vs 5.3% exp (NSQIP) | same | V |
| 3 | 30-day mortality (elective vs emergency laparotomy) | deaths ≤30 d / operations | O | risk-adjusted (P-POSSUM/NSQIP) | [NELA (UK emergency laparotomy audit)](https://www.nela.org.uk/) | B |
| 4 | Anastomotic leak rate (colorectal) | leaks / colorectal anastomoses | O | commonly 3–8% in literature | — | B (gap) |
| 5 | Negative appendicectomy rate | normal histology / appendicectomies | O/P | <10–15% commonly quoted | — | B (gap) |
| 6 | Bile duct injury in lap cholecystectomy | BDI / lap choles | O | ~0.3–0.5% commonly quoted | — | B (gap) |
| 7 | 30-day readmission | readmits / discharges | O | — | [PubMed 25647204](https://pubmed.ncbi.nlm.nih.gov/25647204/) | V |
| 8 | Antibiotic ≤120 min pre-incision | compliant / indicated cases | P | 100% | [WHO SSI guideline](https://ncbi.nlm.nih.gov/books/NBK401132/pdf/Bookshelf_NBK401132.pdf) | V |
| 9 | WHO checklist full completion | full / all cases | P | 100% | [WHO](https://www.who.int/news-room/questions-and-answers/item/safe-surgery-saves-lives-frequently-asked-questions) | V |
| 10 | VTE prophylaxis compliance | appropriate / at-risk | P | ≥95% | [NICE NG89](https://www.nice.org.uk/guidance/ng89) | B |
| 11 | Emergency laparotomy decision-to-theatre time | % within target per urgency category | P/E | NELA standards | [NELA](https://www.nela.org.uk/) | B |
| 12 | Average LOS for tracer procedures (lap chole, hernia) | mean/median days | E | local trend | — | B |

#### 2.2 Orthopaedics / traumatology (10 KPIs)
- **Hip fracture surgery within 36 h (UK) or 24–48 h** (P): operated within the target time / hip fracture admissions. **B** — [National Hip Fracture Database](https://www.nhfd.co.uk/)
- **30-day mortality after hip fracture** (O). **B** — NHFD.
- **Periprosthetic joint infection (PJI) / SSI at 90 days after THA/TKA** (O): NHSN uses 90-day surveillance for implants. **B** — [NHSN SSI chapter](https://www.cdc.gov/nhsn/pdfs/pscmanual/9pscssicurrent.pdf)
- **30-day unplanned reoperation** (O). An NSQIP orthopaedic cohort showed 1.33% overall — [JOSR 2024](https://josr-online.biomedcentral.com/articles/10.1186/s13018-024-04814-9). **V**
- **Arthroplasty revision rate at 1 and 5 years** (O): revisions / primary arthroplasties. Compare with national joint registries (UK NJR, AOANJRR). **B**
- **VTE (DVT/PE) within 90 days after arthroplasty** (O) and **VTE prophylaxis compliance** (P). **B**
- **Open fracture antibiotics within 1 h of arrival** (P). **B** — BOAST open fracture standard, [BOA](https://www.boa.ac.uk/)
- **Open fracture debridement within 12–24 h** (P). **B** — BOAST.
- **Surgical antibiotic timing / checklist compliance** (P): see section 1. **V**
- **Patient-reported outcome (Oxford Hip/Knee Score change)** (PX/O). **B**
- **Average LOS, arthroplasty** (E). **B**

#### 2.3 Neurosurgery (8 KPIs)
- 30-day mortality after craniotomy, stratified by tumour, trauma and vascular cases (O). **B**
- Unplanned return to OR within 30 days (O), using the NSQIP definition. **V** (definition — [PMC10192014](https://pmc.ncbi.nlm.nih.gov/articles/PMC10192014/table/T2))
- SSI after craniotomy and spinal fusion (O), as an NHSN procedure category. **B**
- CSF shunt infection rate within 90 days and shunt revision within 30 days (O). **B**
- Postoperative CSF leak rate after spine or skull-base surgery (O). **B**
- Time from TBI arrival to CT and from CT to craniotomy for acute extradural/subdural haematoma (P). NICE head injury guidance (NG232) expects CT within 1 h for high-risk adults — [NICE NG232](https://www.nice.org.uk/guidance/ng232). **B**
- Wrong-level/wrong-site spine surgery, a never event (O). Target: 0. **B**
- New postoperative neurological deficit rate (O). **B**

#### 2.4 Cardiac / vascular surgery (10 KPIs)
- Operative mortality after isolated CABG (O), as risk-adjusted O/E using STS PROM or EuroSCORE II. **B** — [STS](https://www.sts.org/quality-research-patient-safety/sts-public-reporting-online)
- Deep sternal wound infection / mediastinitis (O). **B**
- Postoperative stroke (O). **B**
- Prolonged ventilation >24 h (O). **B**
- Re-exploration for bleeding (O). **B**
- Use of internal mammary artery in CABG (P). Part of the STS CABG composite. **B**
- Discharge on aspirin, beta-blocker and statin after CABG (P). **B**
- Carotid endarterectomy 30-day stroke/death rate (O). Commonly <6% symptomatic and <3% asymptomatic (AHA guideline thresholds). **B**
- EVAR or open AAA 30-day mortality (O). **B** — [UK National Vascular Registry](https://www.vsqip.org.uk/)
- Major amputation rate and 30-day mortality after amputation (O). **B**

#### 2.5 Urology (8 KPIs)
- Post-TURP/TURBT complication rates, e.g. transfusion, TUR syndrome, return to OR (O). **B**
- Infection/sepsis after transrectal prostate biopsy, with admission within 30 days (O). Transperineal biopsy reduces this. **B**
- Catheter-associated UTI (CAUTI) per 1,000 catheter days (O). **B** — [NHSN CAUTI](https://www.cdc.gov/nhsn/psc/uti/index.html)
- Stone-free rate after PCNL or ureteroscopy (O). **B**
- Time to decompression for obstructed infected kidney, as % within target (P). **B**
- Positive surgical margin rate after radical prostatectomy (O, linked to pathology). **B**
- Antibiotic prophylaxis appropriateness for endourology (P). **B**
- Day-case rate for appropriate procedures (E). **B**

#### 2.6 ENT / otorhinolaryngology (8 KPIs)
- **Post-tonsillectomy haemorrhage**, primary (≤24 h) and secondary (O). The UK National Prospective Tonsillectomy Audit (2003–04) found 0.6% primary and 3% secondary haemorrhage, and rates fell after mid-audit guidance — [Key messages, NPTA](https://research.ucc.ie/en/publications/key-messages-from-the-national-prospective-tonsillectomy-audit/); [Scottish national study](https://pureportal.strath.ac.uk/en/publications/panscotland-tonsillectomy-outcomes-a-national-crosssectional-stud/). **V**
- **Return to theatre for haemorrhage after tonsillectomy** (O). In a UK coblation series, 3.4% were readmitted for haemorrhage and 1.3% returned to theatre — [Cambridge (J Laryngol Otol)](https://www.cambridge.org/core/product/A1B548B2F4BB5A1189523DA7B086EC6C). **V** (single-centre). Australia derived national reference rates by age and sex, 2000–2020 — [PMC9409536](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9409536/). **V**
- Readmission within 30 days after tonsillectomy (O). **V** (Scotland study above)
- Facial nerve injury after parotidectomy or mastoid surgery (O). **B**
- Recurrent laryngeal nerve palsy after thyroidectomy (O). Often ~1–3% permanent in the literature. **B**
- Post-thyroidectomy hypocalcaemia (O). **B**
- Tympanoplasty graft take rate at 6 months (O). **B**
- Time to airway intervention / tracheostomy complication rate (O). **B**

#### 2.7 Ophthalmology (8 KPIs)
- **Posterior capsule rupture (PCR) rate in cataract surgery** (O). Numerator: PCR with or without vitreous loss, plus zonular rupture with vitreous loss. Denominator: cataract operations. RCOphth NOD set an original benchmark of 2%. Measured rates were 1.5% in 2017 and 0.91% for all surgeons in Apr 2020–Mar 2021, against a consultant-only risk-adjustment average of 1.1%. A later RCOphth news item gives 0.69%, more than halved since 2014 — [RCOphth NOD 2020–21](https://www.rcophth.ac.uk/news-views/april-2020-to-march-2021-nod-cataract-annual-report/); [NOD Key Findings 2017](https://curriculum.rcophth.ac.uk/wp-content/uploads/2017/07/NOD-Audit-Report-2017-Key-Findings.pdf); [RCOphth latest audit news](https://www.rcophth.ac.uk/news-views/latest-audit-figures-show-improved-outcomes-of-cataract-procedures/). **V**
- **Visual acuity loss (doubling of the visual angle or worse) after cataract surgery** (O). NOD benchmark: 1.5% overall — [HQIP NOD 2016 report](https://www.hqip.org.uk/wp-content/uploads/2018/02/national-ophthalmology-database-audit-annual-report-2016.pdf). **V**
- Postoperative endophthalmitis rate (O). Commonly quoted <0.1% (≤1 per 1,000) with intracameral antibiotics. **B**
- Proportion achieving BCVA ≥6/12 after cataract surgery, in eyes without co-pathology (O). WHO-based targets for LMIC cataract programmes: >80–90% good outcome. **B**
- Refractive outcome within ±1.0 D of target (O). **B**
- Cataract surgical rate (CSR) per million population, and cataract surgical coverage (S/P, population level). **B**
- Waiting time to cataract surgery (E). **B**
- Anti-VEGF injection endophthalmitis rate (O). **B**

### Inferences
- For Mongolia, the cataract PCR rate and post-op visual acuity are cheap and powerful surgeon-level KPIs. NOD publishes surgeon-level funnel plots, and RCOphth risk-adjusts PCR by case complexity.
- ENT tracer: post-tonsillectomy haemorrhage, with a clear split between primary/secondary and readmission/return-to-theatre definitions.

### Gaps
- The cardiac, vascular, urology and neurosurgery benchmarks above (STS, NVR, CEA thresholds) were **not fetched** in this session. Verify on the STS, NVR or ESVS/AHA sites before quoting numbers.
- No authoritative 3.5% post-tonsillectomy benchmark was found; use the NPTA 3% secondary figure.
- The general-surgery tracer benchmarks (anastomotic leak, negative appendicectomy, bile duct injury) are from background knowledge only.

---

## 3. Obstetrics & gynaecology

### Takeaway
WHO recommends the Robson 10-Group Classification as the global standard for monitoring and comparing caesarean rates. The Joint Commission's PC-02 NTSV caesarean rate (nulliparous, term, singleton, vertex) roughly equals Robson groups 1+2 and is the best single physician- or department-level CS KPI. It should be paired with a balancing neonatal measure (PC-06). For maternal safety the core set is OASI (3rd/4th-degree tear) rate, PPH rate, episiotomy rate, maternal mortality and maternal near-miss.

### Cited Findings
| # | KPI | Definition | Type | Benchmark | Source | Status |
|---|---|---|---|---|---|---|
| 1 | Robson 10-group CS report | For each group: group size (% of all births), CS rate within group, and contribution of the group to overall CS rate | P/O | WHO standard for facilities. Classifies all women into 10 mutually exclusive, totally inclusive groups using parity, number of fetuses, previous CS, onset of labour, gestational age and presentation | [WHO Robson Implementation Manual 2017](https://www.who.int/publications/i/item/9789241513197) | V |
| 2 | Overall CS rate | CS / all births | O | WHO: population-level CS rates up to ~10% are associated with falling maternal and neonatal mortality; above that, no further mortality reduction. There is no "ideal" hospital rate, and the C-Model tool calculates facility reference rates | [WHO statement FAQ](https://www.who.int/news-room/questions-and-answers/item/who-statement-on-caesarean-section-rates-frequently-asked-questions); [WHO C-Model](https://www.who.int/japan/news/detail-global/29-11-2018-tool-to-calculate-caesarean-section-reference-rates-at-health-facilities-is-launched-the-c-model) | V |
| 3 | NTSV CS rate (TJC PC-02 / CMS eCQM CMS334) | CS among nulliparous, ≥37 wk, singleton, vertex / all such births | O | The measure targets wide inter-facility variation, and TJC warns against inappropriately low rates. The Healthy People 2030 target (23.6%) was **not verified** here | [TJC PC-02 v2024B](https://manual.jointcommission.org/releases/TJC2024B/MIF0167.html); [eCQI CMS334 2026](https://ecqi.healthit.gov/ecqm/hosp-inpt/2026/cms0334v7) | V (target B) |
| 4 | Unexpected complications in term newborns (PC-06) | Severe/moderate complications in term newborns without preexisting conditions / such newborns | O (balancing) | Paired with PC-02 to detect unintended harm | [TJC PC-02 page](https://manual.jointcommission.org/releases/TJC2024B/MIF0167.html) | V (pairing); B (exact definition) |
| 5 | OASI (3rd/4th-degree tear) rate | OASI / vaginal births (split spontaneous vs instrumental) | O | Reported 1.9–3.1% in UK units. The RCOG OASI Care Bundle (antenatal information, manual perineal protection, mediolateral episiotomy when indicated) was evaluated in a stepped-wedge trial | [Springer IUJ](https://link.springer.com/10.1007/s00192-019-03978-x); [Gurol-Urganci BJOG 2020](https://openaccess.sgul.ac.uk/112379/1/Gurol%20BJOG%202020.pdf); [ISRCTN12143325](https://www.isrctn.com/pdf/ISRCTN12143325) | V |
| 6 | Episiotomy rate | episiotomies / vaginal births | P | WHO recommends against routine/liberal episiotomy. Restrictive use is the target and is usually monitored as a trend | [WHO intrapartum care recs 2018](https://www.who.int/publications/i/item/9789241550215) | B |
| 7 | PPH rate | blood loss ≥500 mL (≥1,000 mL severe), ideally measured not estimated, / births | O | WHO 2023 consensus on PPH detection and the E-MOTIVE bundle (calibrated drape, bundle treatment). Severe PPH (≥1,500 mL) and transfusion rate are also used | [WHO PPH roadmap/recs](https://www.who.int/publications/i/item/9789240081802) | B |
| 8 | Uterotonic prophylaxis in third stage | women given oxytocin (or alternative) / births | P | target ~100% (WHO) | [WHO PPH recommendations](https://www.who.int/publications/i/item/9789241550420) | B |
| 9 | Institutional maternal mortality ratio | maternal deaths / 100,000 live births (facility) | O | SDG 3.1 target <70 per 100,000 nationally; each death reviewed via MDSR | [WHO MDSR](https://www.who.int/publications/i/item/9789240036666) | B |
| 10 | Maternal near-miss rate / mortality index | near-miss cases per 1,000 live births; MI = deaths / (near-miss + deaths) | O | WHO near-miss approach | [WHO near-miss approach](https://www.who.int/publications/i/item/9789241502221) | B |
| 11 | Eclampsia and magnesium sulfate use in severe pre-eclampsia | MgSO4 given / severe PE cases | P | ~100% | WHO | B |
| 12 | Decision-to-delivery interval for Category 1 CS | % ≤30 min | P | RCOG/NICE: 30-min target for Cat 1 | [NICE NG192 CS](https://www.nice.org.uk/guidance/ng192) | B |
| 13 | Apgar <7 at 5 min / term NICU admission | events / live births | O | balancing | — | B |

- Robson implementation pitfalls: missing data, misclassification, and lack of consensus on core variable definitions — [BMJ Open 2019 Sri Lanka](https://bmjopen.bmj.com/content/9/2/e027317.full.pdf); [WHO Robson manual](https://www.who.int/publications/i/item/9789241513197). **V**

### Inferences
- In Mongolia, start with the Robson table monthly (the data are already in delivery registers), plus NTSV CS, OASI, PPH ≥1,000 mL and institutional MMR. Interpret CS rates against the Robson group mix, not a single fixed target.
- Gynaecology add-ons (B): hysterectomy complication rate, including bladder and ureteric injury, and return to OR.

### Gaps
- Healthy People 2030 NTSV target 23.6% was not verified.
- RCOG/RCOG-NMPA PPH benchmark figures were not retrieved. The UK National Maternity and Perinatal Audit (NMPA) publishes PPH ≥1,500 mL and OASI rates, and its site should be checked.
- The WHO PPH and near-miss URLs were given from background and not fetched.

---

## 4. Anaesthesiology

### Takeaway
Anaesthesia KPIs are mainly process and safety measures. The US CMS MIPS/ASA measure set (PONV prophylaxis #430, normothermia #424, paediatric POV #463) gives formal definitions, but no public national performance benchmarks were found. Add safety outcomes common in LMIC programmes: anaesthesia-related mortality, difficult airway events and unplanned ICU admission.

### Cited Findings
- **PONV prophylaxis (MIPS #430)** (P). Numerator: patients with ≥3 PONV risk factors given ≥2 prophylactic antiemetics of different classes. Denominator: adults having an inhalational GA procedure. Risk factors: female sex, prior PONV or motion sickness, non-smoker, postoperative opioids — [CMS QPP #430 (2022)](https://qpp.cms.gov/docs/QPP_quality_measure_specifications/CQM-Measures/2022_Measure_430_MIPSCQM.pdf); [2025 spec](https://healthmonix.com/wp-content/uploads/2025/01/2025_Measure_430_MIPSCQM.pdf). **V**
- **Paediatric POV prophylaxis (MIPS #463)** (P). Children aged 3–17 having GA with ≥2 risk factors should receive combination therapy including a 5-HT3 antagonist — [CMS QPP #463](https://qpp.cms.gov/docs/QPP_quality_measure_specifications/CQM-Measures/2022_Measure_463_MIPSCQM.pdf). **V**
- **Perioperative normothermia (MIPS #424)** (O). Numerator: patients with a temperature ≥35.5 °C within 30 min before or 15 min after anaesthesia end. Denominator: GA/neuraxial cases ≥60 min — [CMS QPP #424 (2021)](https://qpp.cms.gov/docs/QPP_quality_measure_specifications/CQM-Measures/2021_Measure_424_MIPSCQM.pdf). **V** (the 35.5 °C threshold is from background: **B**)
- Metric caution: many PONV metrics have floor and ceiling effects and lack risk adjustment, so a clinician-level, risk-adjusted approach is advised — [Appl Clin Inform 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7390620). The ASA NACOR registry offers peer benchmarking — [ASA](https://www.asahq.org/macra/~/media/sites/macra/files/qc-case-study.pdf). **V**
- Other proposed anaesthesia KPIs (all **B**):
  1. Pre-anaesthesia assessment documented before elective surgery (P, target 100%).
  2. WHO checklist Sign-in completed (P).
  3. Pulse oximetry and capnography for all GA (S/P, target 100%), per the WHO-WFSA International Standards for a Safe Practice of Anaesthesia — [WFSA](https://wfsahq.org/resources/international-standards-for-a-safe-practice-of-anaesthesia/).
  4. Anaesthesia-related mortality within 24 h / 48 h per 10,000 anaesthetics (O).
  5. Unanticipated difficult airway / failed intubation / CICO events (O).
  6. Unplanned ICU admission after surgery (O).
  7. Severe PACU pain (NRS ≥7) on arrival (PX/O).
  8. Accidental dural puncture rate in labour epidurals (O).
  9. Anaesthesia-attributable first-case delay (E).
  10. Medication errors / anaphylaxis events reported (O).
  - The RCoA "Raising the Standards: Quality Improvement Compendium" contains many audit recipes — [RCoA](https://www.rcoa.ac.uk/safety-standards-quality/quality-improvement/raising-standards-rcoa-quality-improvement-compendium).

### Inferences
- In resource-limited settings, the WFSA standards for oximetry and capnography are structural KPIs. A department-level "% of GA with capnography" is a meaningful first metric.

### Gaps
- No public national performance rates for MIPS #430, #424 or #463 were found.
- The RCoA compendium audit targets were not fetched.

---

## 5. Intensive care / ICU

### Takeaway
Core ICU KPIs are device-associated infections (VAP or VAE, CLABSI, CAUTI per 1,000 device-days), risk-adjusted mortality (SMR = observed/expected using APACHE II or SAPS), ventilator days and utilization, unplanned extubation, ICU readmission within 48 h, and sepsis bundle compliance. ESICM/Rhodes (2012) indicators are the European reference, but no fixed numeric targets were retrieved. Published LMIC rates are much higher than US NHSN rates.

### Cited Findings
- ESICM quality indicators (Rhodes et al. 2012) are a prospectively defined indicator set widely adopted in Europe. It includes ICU structure, 48-h readmission, nosocomial infection rates, SMR, unplanned extubation, and others — [Dovepress JMDH 2025 (12-year multicentre ICU QC)](https://www.dovepress.com/effect-of-icu-quality-control-and-secondary-analysis-a-12-year-multice-peer-reviewed-fulltext-article-JMDH). **V** (framework); indicator list **B**
- **VAP rate** (O): VAP episodes / 1,000 ventilator-days. China's national ICU QC programme reported a median of 0 and a mean of 6.29 per 1,000 ventilator-days, noting that many studies report 8–18 — [Front Med 2022](https://link.springer.com/content/pdf/10.1007/s11684-022-0970-x.pdf). **V**
- Observed adult ICU rates in an LMIC multicentre study: CLABSI 7.1 and VAP 4.8 per 1,000 device-days — [ARIC 2023](https://aricjournal.biomedcentral.com/articles/10.1186/s13756-023-01208-0/tables/2). Another 2020 study: VAP 11.3 and CLABSI 4.1 per 1,000 device-days — [ARIC 2020](https://aricjournal.biomedcentral.com/articles/10.1186/s13756-020-00871-x/tables/2). **V**
- **CLABSI** (O): CLABSIs / 1,000 central-line days, using NHSN definitions — [NHSN CLABSI](https://www.cdc.gov/nhsn/psc/bsi/index.html). **B**. US benchmarks are reported as SIR, with a target SIR <1.
- **SMR** (O): observed / expected deaths, with expected deaths from APACHE II (or SAPS II/III). Target ≤1.0 — [Front Med 2022](https://academic.hep.com.cn/fmd/CN/10.1007/s11684-022-0970-x). **V** (definition)
- Other ICU KPIs (all **B**):
  - **Ventilator days / device utilization ratio**: ventilator-days / patient-days (E/P).
  - **Unplanned extubation**: events / 100 ventilator-days (O).
  - **ICU readmission ≤48 h**: readmits / ICU discharges (O). Commonly <3–5%.
  - **VAP prevention bundle compliance**: head-of-bed elevation, daily sedation interruption and spontaneous breathing trial, oral care (P).
  - **CLABSI insertion bundle compliance** (P).
  - **Sepsis hour-1 bundle**: lactate, blood cultures before antibiotics, antibiotics ≤1 h, fluids 30 mL/kg — [SSC 2021 guidelines](https://www.sccm.org/survivingsepsiscampaign/guidelines-and-resources/surviving-sepsis-campaign-adult-guidelines-2021) (P).
  - **Pressure injuries**: grade ≥2 per 1,000 ICU days (O).
  - **ICU night/after-hours discharges** (E).
  - **Delayed ICU admission from ED/wards**: % >4–6 h (E).
  - **Intensivist-to-bed ratio** (S).
  - **Antimicrobial days of therapy / 1,000 patient-days** (P).

### Inferences
- For Mongolia, device-associated infection rates and SMR (APACHE II is free and paper-based) are feasible. Compare against INICC or other LMIC rates rather than US NHSN, and track trend and bundle compliance.

### Gaps
- No numeric ESICM or SCCM target values were retrieved. SCCM does not appear to publish fixed numeric benchmarks.
- The INICC (International Nosocomial Infection Control Consortium) LMIC pooled rates were not fetched. They would be the ideal comparator for Mongolia.

---

## 6. Emergency medicine

### Takeaway
Standard ED flow KPIs follow EDBA definitions: door-to-provider, LWBS, ED LOS (discharged and admitted), boarding time and 72-h returns. High performers have door-to-provider under 20 min and LWBS under 1% (a consultancy framing). The 72-h return rate is about 3–6% but is a weak quality signal. Returns with admission, or with higher acuity, are better. Triage accuracy is measured as under-triage and over-triage against outcomes. US data show substantial mistriage.

### Cited Findings
- **Definitions (EDBA-aligned)** — [BMC Emerg Med suppl.](https://www.springermedizin.de/resource/supplementary/12873_2019_285_MOESM1_ESM.pdf/17415492); [ACEP Now on standardized data](https://www.acepnow.com/article/to-optimize-patient-flow-we-need-accurate-standardized-data/). **V**
  - LWBS: patients who leave after registration but before triage or provider evaluation, as a % of ED arrivals.
  - Door-to-provider: median time from arrival to first contact with a physician or APP.
- EDBA's latest data cover calendar year 2024 across ~1,400 full-service EDs — [EDBA recommendations 2026](https://oncprojectracking.healthit.gov/support/secure/attachment/102286/EDBA%20Recommendations%20for%20Acumen%203.30.26.docx). **V**
- High-reliability EDs: median door-to-provider <20 min and LWBS <1% — [Kaufman Hall](https://www.kaufmanhall.com/insights/article/average-performance-ed-jeopardizes-patient-safety-margins-and-morale). **V** (consultancy, not EDBA)
- LWBS rose to record levels as volumes rebounded — [Becker's](https://www.beckershospitalreview.com/care-coordination/record-number-of-patients-leaving-eds-without-complete-care/). **V**
- **72-h return visit rate** (O): returns to the same ED within 72 h / ED discharges.
  - NHAMCS 1998–2006: 3.2%. Other ACEP-cited data: 5.7%. There is no empirical basis for the 72-h cutoff — [ACEP Now](https://acepnow.com/article/return-ed-visits-poor-performance-flawed-metric).
  - 95% of 72-h returns with admission showed no care deficit on review — [PubMed 26160967](https://pubmed.ncbi.nlm.nih.gov/26160967/).
  - A worsening triage score on return (CTAS) predicts admission — [WestJEM](https://journalpub.escholarship.org/westjem/article/21302/galley/40026/download).
  - **V** for all of the above. Implication: use "72-h return with admission" plus case review, not the raw rate.
- **Triage accuracy / mistriage** (P/O): % under-triaged and % over-triaged against an outcome-based reference (e.g., ICU admission or early critical intervention).
  - US adults (KPNC, 21 EDs): a mistriage algorithm found 41% higher relative risk of under-triage in some patient groups — [JAMA Netw Open 2023 / PubMed 36930151](https://pubmed.ncbi.nlm.nih.gov/36930151/).
  - Paediatric US ESI: 34.1% correct, 58.5% over-triage, 7.4% under-triage — [JAMA Pediatr 2024 / PubMed 39133479](https://pubmed.ncbi.nlm.nih.gov/39133479/).
  - ESI has substantial inter-rater reliability — [PMC4318610](https://pmc.ncbi.nlm.nih.gov/articles/PMC4318610).
  - 2025 meta-analysis of ESI accuracy — [PMC12382730](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12382730/).
  - **V**
- Other ED KPIs (all **B**):
  - **ED LOS**: median arrival-to-departure, separately for discharged and admitted patients (CMS OP-18, ED-2) — [CMS QualityNet](https://qualitynet.cms.gov/).
  - **Boarding time**: admit decision to departure (E).
  - **4-hour standard**: % of patients spending ≤4 h in ED. UK: historic 95%, current interim 78% (RCEM/NHS) (E).
  - **Door-to-ECG ≤10 min** for chest pain (P).
  - **STEMI door-to-balloon ≤90 min** or **door-to-needle ≤30 min** (P).
  - **Stroke door-to-CT ≤25 min** and **door-to-needle ≤60 min** (P).
  - **Sepsis antibiotics ≤1 h** (P).
  - **Time to analgesia for severe pain** (PX/P).
  - **Patient experience** (PX).
  - **Missed diagnosis / ED-related mortality within 7 days of discharge** (O).

### Inferences
- For a Mongolian ED, start with door-to-doctor (median and % ≤ the triage-category target), LWBS, ED LOS by disposition, 72-h return with admission, and time-critical pathways (STEMI, stroke, sepsis). Use triage-category-specific targets, e.g., Manchester/ESI-based maximum wait times.

### Gaps
- Actual EDBA 2024 medians for door-to-provider and LWBS were not obtained.
- No validated universal under-triage target was found. Trauma literature often cites the ACS-COT target of <5% under-triage, which is not verified here and is **B**.

---

## 7. Radiology / diagnostic imaging physicians

### Takeaway
Key radiologist KPIs: report turnaround time (TAT) by urgency, discrepancy/error rates from peer review or discrepancy meetings, critical-result communication and repeat or rejected examination rates. The RCR says there is no defined national standard for discrepancy rates. Published audits show major discrepancies of about 2.6–5.4%, and RCR sample audits use local targets of 5% major and 10% minor. NHS England defines TAT as time from examination to a verified report available to the referrer.

### Cited Findings
- **Report TAT** (E/P). Defined as time from examination completion to a verified report available to the referrer, measured as median and % within target, by urgency — [NHS England diagnostic imaging TAT guidance](https://www.england.nhs.uk/long-read/diagnostic-imaging-reporting-turnaround-times/). **V**
  - The RCR cites a national target from Aug 2023 of 100% of scans reported within 4 weeks. 976,000 scans breached it in 2024 — [RCR news](https://www.rcr.ac.uk/news-policy/latest-updates/radiology-delays-worst-on-record-despite-spend-on-private-providers-soaring/). **V**
  - A CQC review found only 32% of ED images were reported within 4 hours — [RCR/CQC review](https://www.sor.org/getmedia/0ce575a5-a886-4194-a14d-e8221b702275/rcr-cqc-radiology-review-where-are-we-now_3.pdf). **V**
  - Common local targets (**B**): ED CT ≤1 h (critical ≤30 min), inpatient ≤24 h, outpatient ≤7–14 days.
- **Discrepancy rate** (O). Numerator: reports with a significant (major) discrepancy on second read or peer review. Denominator: reviewed reports. There is no national standard; published centres report 2.6–5.4%. An RCR sample audit used local targets of 5% (major) and 10% (minor) — [RCR audit: provisional vs final on-call CT reports](https://www.rcr.ac.uk/career-development/audit-quality-improvement/auditlive-radiology/is-that-your-final-answer-an-audit-of-provisional-versus-final-reports-of-on-call-ct-imaging). **V**
- RCR Standards for interpretation and reporting of imaging investigations (3rd ed., Oct 2025): departments should have SOPs for TAT and for communication of unexpected or time-critical findings — [RCR reporting standards guidance](https://www.rcr.ac.uk/media/wlsf4ufl/ppqi_reporting-standards-guidance.pdf). **V**
- Ireland's National Radiology QI programme reports peer review and discrepancy metrics nationally (2nd NRQI report 2024) — [RCPI NRQI 2024](https://www.rcpi.ie/Portals/0/Document%20Repository/Healthcare%20Leadership/National%20Specialty%20Quality%20Improvement%20Programmes/Summary%20Reports/2nd%20NRQI%20SUMMARY%20Report%202024.pdf). **V** (existence); figures not extracted
- Other radiology KPIs (all **B**):
  - **Critical/urgent finding communication within the defined time**, % documented (P).
  - **Peer-review participation**: % of radiologists meeting the review quota (S/P).
  - **Reject/repeat rate** for radiographs (E). Commonly <5–8%.
  - **Contrast reaction / extravasation events** (O).
  - **Appropriateness of CT requests** against guidelines, e.g. ACR or iRefer (P).
  - **Diagnostic reference level (DRL) compliance** for radiation dose (P).
  - **Reports per radiologist FTE / RVU productivity** (E).
  - **Biopsy diagnostic yield** for interventional radiology (O).
  - **Mammography recall rate and cancer detection rate** (O). ACR BI-RADS benchmarks: recall 5–12%, CDR ≥2.5/1,000 — [ACR BI-RADS](https://www.acr.org/Clinical-Resources/Clinical-Tools-and-Reference/Reporting-and-Data-Systems/Bi-Rads).

### Inferences
- With limited radiologists in Mongolia, TAT by urgency category and a structured discrepancy meeting (RCR-style learning from discrepancies) are the most feasible. Make the discrepancy rate a learning metric, not a punitive one.

### Gaps
- The NHS England document's specific TAT target hours were not extracted.
- ACR RADPEER score-distribution benchmarks were not retrieved.

---

## 8. Pathology physicians (anatomic pathology)

### Takeaway
The CAP measures turnaround time with a QCDR measure: biopsy reports signed out within 2 business days of accession. CAP publishes decile benchmarks, not a single target. Other pathology KPIs: frozen-section turnaround and concordance, amended/corrected report rate, synoptic cancer-report completeness, and second-opinion discrepancy rate.

### Cited Findings
- **Biopsy TAT (CAP QCDR measure CAP 22)** (E/P). Numerator: biopsy cases where report date minus accession date is ≤2 business days. Denominator: all biopsy cases — [CAP22 spec](https://www.cap.org/wp-content/uploads/documents/CAP22_Turnaround-Time-Biopsies.pdf); [CAP22 2021](https://documents.cap.org/documents/cap-22-turnaround-time-biopsies-2021.pdf). **V**
  - The 2023 CAP Pathology Benchmarks QCDR document gives decile performance distributions for this measure (one decile starts at ~90.6%). It is a percentile table, not an official 90% target — [CAP 2023 benchmarks](https://documents.cap.org/documents/2023-Pathology-Benchmarks_QCDR.pdf). **V**
- **Complex/large specimen TAT**: a CAP Q-Probes study of 56 institutions found TAT generally good but with wide variation. Longer TAT was associated with frozen sections, special handling and malignancy — [PubMed 25611100](https://pubmed.ncbi.nlm.nih.gov/25611100/); [CAP Today](https://www.captodayonline.com/Archives/1212/1212d_lab_tats.html). **V**
- **Frozen section TAT** (E). Commonly cited CAP/ADASP guidance is ≥90% of single-block frozen sections within 20 min. **B**; this was **not confirmed** in this session's search. Separate slide-preparation and interpretation time measurement is used in frozen-section QA — [ASCP AJLM](https://education.ascp.org/AssetListing/AJLM2104-CME-CMLE-Frozen-Section-Quality-Assurance-Using-Separate-Frozen-Section-Slide-Preparation-Times-and-Interpretative-Time-Measurements-to-Improve-Process-4608/Frozen-Section-Quality-Assurance-Using-Separate-Frozen-Section-Slide-Preparation-Times-and-Interpretative-Time-Measurements-to-Improve-Process-43993). **V** (method only)
- Other pathology KPIs (all **B**):
  - **Frozen–permanent section concordance**: major discordance / frozen sections (O). Q-Probes historic ~1–2% discordance, ~98% accuracy.
  - **Amended (corrected) report rate**: amended for diagnostic error / all reports (O). Commonly ~1–5 per 1,000.
  - **Synoptic cancer-report completeness** against CAP cancer protocols or the ICCR datasets (P). Target 100% — [CAP cancer protocols](https://www.cap.org/protocols-and-guidelines/cancer-reporting-tools/cancer-protocol-templates); [ICCR](https://www.iccr-cancer.org/).
  - **Second-opinion / intradepartmental review discrepancy rate** (O).
  - **Critical/unexpected diagnosis communication** within the defined time (P).
  - **Specimen identification / labelling error rate** (P).
  - **Cytology–histology correlation rate** (O).
  - **External quality assessment (EQA) participation and pass rate** (S).
  - **Autopsy report TAT** (E).

### Inferences
- The Mongolian lab can adopt the CAP22-style "% biopsies reported ≤2 working days" plus amended-report rate and synoptic completeness for cancer resections, all measurable from the LIS.

### Gaps
- The 20-minute frozen-section benchmark was not verified (search did not confirm it).
- The CAP 2023 decile table values were not fully extracted.

---

## 9. Dentistry / oral & maxillofacial surgery

### Takeaway
There are few formal benchmarked KPIs for hospital dentistry and OMFS. The ADA Dental Quality Alliance (DQA) measures focus on prevention and care continuity. A DQA measure on complications after surgical extraction exists only at concept stage. OMFS KPIs therefore have to be built from literature-based surgical outcomes: dry socket, post-extraction infection, implant survival, nerve injury, return to OR, and fracture-fixation infection or malocclusion.

### Cited Findings
- DQA measures focus on prevention and disease management, for example oral evaluation and ED visits for non-traumatic dental conditions — [ADA DQA](https://www.ada.org/en/science-research/dental-quality-alliance); [DQA measures](https://ada.org/resources/research/dental-quality-alliance/dqa-dental-quality-measures); [ADA News 2024](https://adanews.ada.org/ada-news/2024/october/what-to-know-about-the-dental-quality-alliance/). **V**
- A DQA concept-stage measure covers complications after surgical extraction, with no endorsement — [PCDH clearinghouse](https://apps.dentistry.uiowa.edu/SterilizerMonitor/Measures/Details/505). **V**
- **Implant integration success**: one OMFS department (Cleveland Clinic) reported 95% (n=216) in 2023 — [Cleveland Clinic outcomes](https://my.clevelandclinic.org/departments/head-neck/outcomes/355-dental-implant-success-rate). **V** (single institution). Surgical complications are associated with early implant failure — [PubMed 30350385](https://pubmed.ncbi.nlm.nih.gov/30350385/). **V**
- Proposed OMFS/dental KPIs (all **B**; a target is literature-typical only):
  1. **Dry socket (alveolar osteitis) rate** after extraction (O). Literature ~1–5% routine, up to ~30% for impacted third molars.
  2. **Post-extraction infection rate** (O).
  3. **Inferior alveolar / lingual nerve injury** after third-molar surgery (O). Temporary ~0.4–8%, permanent <1%.
  4. **Implant survival at 1 year** (O). Typically ≥95–97%.
  5. **Fracture fixation complications**: infection, malocclusion, plate removal (O).
  6. **Unplanned return to OR / readmission** for OMFS (O).
  7. **Time to drainage for odontogenic deep neck/facial space infection** (P).
  8. **Antibiotic prophylaxis appropriateness**: no routine antibiotics for simple extractions (P).
  9. **Instrument sterilization biological indicator pass rate** (S/P).
  10. **Patient satisfaction / pain score day 1** (PX).
  11. **Waiting time to procedure under GA** for paediatric dental cases (E).
  12. **Caries-related treatment completion**: % of treatment plans completed (P).

### Inferences
- In Mongolia, the dental department's most feasible KPIs are dry socket, post-op infection, nerve-injury reporting, sterilization compliance and antibiotic appropriateness.

### Gaps
- No authoritative published benchmark was found for dry socket or implant survival. The "≤3% dry socket / ≥97% implant survival" figures came only from a non-authoritative third-party file and are excluded as sources.
- BAOMS (UK) or AAOMS outcome measures were not retrieved.

---

## 10. Benchmark-source map (by body) and Mongolia feasibility notes

### Takeaway
Bodies with verified, quotable benchmarks or definitions: WHO (checklist, SAP timing, Robson), CMS/TJC (PC-02, MIPS anaesthesia measures), NSQIP (O/E only), RCOphth NOD (PCR 2% benchmark), RCR (TAT definitions, no discrepancy standard), CAP (biopsy TAT ≤2 days) and EDBA (definitions). Several requested bodies (ACOG, RCOG, ACEP, SCCM, ASA) publish guidance and measure definitions rather than numeric targets.

### Cited Findings
- WHO: checklist [FAQ](https://www.who.int/news-room/questions-and-answers/item/safe-surgery-saves-lives-frequently-asked-questions); SAP timing [guideline](https://ncbi.nlm.nih.gov/books/NBK401132/pdf/Bookshelf_NBK401132.pdf); Robson [manual](https://www.who.int/publications/i/item/9789241513197). **V**
- TJC/CMS: PC-02 [manual](https://manual.jointcommission.org/releases/TJC2024B/MIF0167.html); MIPS #430/#424 [QPP](https://qpp.cms.gov/docs/QPP_quality_measure_specifications/CQM-Measures/2022_Measure_430_MIPSCQM.pdf). **V**
- RCOphth NOD [2020–21](https://www.rcophth.ac.uk/news-views/april-2020-to-march-2021-nod-cataract-annual-report/); RCR [reporting standards](https://www.rcr.ac.uk/media/wlsf4ufl/ppqi_reporting-standards-guidance.pdf); CAP [CAP22](https://www.cap.org/wp-content/uploads/documents/CAP22_Turnaround-Time-Biopsies.pdf). **V**
- LMIC OR-efficiency comparator: Ethiopia, 35.8% cancellation — [PMC8742370](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8742370/). **V**
- LMIC ICU infection comparator: CLABSI 7.1 and VAP 4.8 per 1,000 device-days — [ARIC 2023](https://aricjournal.biomedcentral.com/articles/10.1186/s13756-023-01208-0/tables/2). **V**

### Inferences
- **Physician-level vs department-level.** Physician appraisal fits volume, risk-adjusted outcomes (SSI, return to OR, PCR, OASI, NTSV CS), process compliance (checklist, SAP timing), and peer-review or discrepancy measures for radiology and pathology. Flow measures fit department-level evaluation: FCOTS, utilization, cancellations, ED LOS and LWBS. These are system-driven.
- **Small numbers.** With low surgeon volumes in Mongolia, use 12-month rolling rates, funnel plots (95%/99.8% control limits) or CUSUM, rather than monthly percentages.
- **Data feasibility.** Feasible from paper or HIS data now: checklist, SAP timing, FCOTS, cancellations, Robson, OASI, PPH, door-to-doctor, LWBS, ED LOS, TAT for radiology and pathology. Feasible with surveillance effort: SSI (30/90-day), VAP/CLABSI (NHSN criteria plus device-day counts), SMR (APACHE II), 72-h returns.

### Gaps
- No specific Mongolian MoH national KPI sets for these specialties were searched. This falls outside this scope and may be covered by another researcher.
- ACOG, ACEP, SCCM and ASA numeric targets were largely not found. These bodies mostly publish definitions and guidelines rather than targets.
