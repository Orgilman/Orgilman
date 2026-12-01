# KPIs for Hospital Management, Administrative and Non-Clinical Support Roles

Research date: 2026-11-30. Scope: management (CEO/director, medical director, quality manager), finance/revenue cycle, HR, patient access/call center, IT/HIS, supply chain, biomedical engineering, facilities, housekeeping/EVS, food services, laundry, security, patient transport, complaints handling.

Method note (read first):
- Web searches worked; direct page fetches to **www.hfma.org** and **hdc.gov.mn** failed (hosts not allowed in this session's network). So the HFMA MAP Keys formulas and the Mongolian Center for Health Development (ЭМХТ) 2024 indicator tables could not be opened and read in full. MAP Keys details below come from search-result summaries of the official HFMA PDF.
- In the KPI tables, the **Source** column holds the URL that supports the definition or benchmark. When a row says "standard definition, no benchmark verified", the formula is ordinary management-accounting or operations practice and **no published target was confirmed in this session**. The report writer should not present those as sourced benchmarks.
- Many published support-service benchmarks (EVS, transport, IT, linen, call center) come from trade press, vendor blogs or single-hospital posters, not standards bodies. Each finding is tagged with its source type.

---

## 1. Hospital-level operational KPIs (CEO/Director and Medical Director): bed occupancy, ALOS, bed turnover, outpatient wait, theatre utilisation, patient satisfaction, complaint resolution

### Takeaway
The most defensible hospital-level benchmarks are about 85% bed occupancy as an upper limit (OECD citing NICE, while noting there is no consensus on an "optimal" rate), OECD averages (72% occupancy in 2023; Asia-Pacific acute ALOS about 5.8 days), and the NHS GIRFT 85% capped touch-time theatre utilisation target, which has been criticised in peer review. Mongolia's ЭМХТ (Center for Health Development) publishes annual national indicators that should be the local comparator, but they could not be opened here.

### Cited Findings
- About 85% bed occupancy "is often considered a maximum to reduce the risk of bed shortages", though "there is no consensus about the optimal occupancy rate" (OECD citing NICE 2018). — [OECD Health at a Glance 2025: Hospital beds and occupancy](https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/hospital-beds-and-occupancy_152d839e.html)
- Average OECD bed occupancy was 72% in 2023. Only 2 of 29 countries (Ireland, Canada) were above 85%. — [OECD Health at a Glance 2025](https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/hospital-beds-and-occupancy_152d839e.html)
- EU curative-care bed occupancy averaged 74% over 2012–19. Ireland and Portugal were at 80% or more in 2022. — [OECD Health at a Glance: Europe 2024](https://www.oecd.org/en/publications/health-at-a-glance-europe-2024_b3704e14-en/full-report/component-64.html)
- Acute-care ALOS averages about 5.8 days across Asia/Pacific countries (search-snippet figure; Mongolia-specific value not extracted). — [OECD Society at a Glance Asia/Pacific 2025: Hospital activities](https://www.oecd.org/en/publications/society-at-a-glance-asia-pacific-2025_24fa8f05-en/full-report/hospital-activities_5267fad9.html)
- Theatre: GIRFT's high-volume low-complexity (HVLC) programme set a goal of **85% capped touch-time utilisation** (touch time counted only within planned session time). NHS England lists it under efficiency metrics alongside on-the-day cancellation rates and theatre estate utilisation. — [GIRFT HVLC guide 2021](https://www.baoms.org.uk/_userfiles/pages/files/professionals/girft/girft_hvlc_guide_published_may_2021_v2.pdf); [NHS England: Theatres, surgery and perioperative care](https://www.england.nhs.uk/long-read/theatres-surgery-and-perioperative-care/)
- A peer-reviewed critique (Anesthesiology and Perioperative Science, Oct 2024) concludes that capped touch-time utilisation and the 85% target are "not a suitable metric", "unachievable in any sustainable way", and that the algorithm produces aberrant values. NHS trusts' FOI responses show inconsistent definitions, for example whether on-the-day cancellations are included, and some use 85% main theatre and 90% day-surgery targets. — [PMC11488670](https://pmc.ncbi.nlm.nih.gov/articles/PMC11488670)
- Complaint handling (England): regulation 13(3) of the NHS Complaints Regulations 2009 requires acknowledgement **no later than 3 working days** after receipt, orally or in writing. The regulations set no fixed deadline for the full investigation. — [legislation.gov.uk SI 2009/309 reg 13](https://legislation.gov.uk/uksi/2009/309/regulation/13/data.xht); [NHS England complaints policy](https://www.england.nhs.uk/long-read/nhs-england-complaints-policy/)
- Complaint handling (Scotland): acknowledge in writing within 3 days and investigate within **20 working days** or as soon as reasonably practicable. — [Scottish Government complaints guidance](https://www.gov.scot/publications/help-guidance-handling-learning-feedback-comments-concerns-complaints-nhs-health-care-services/pages/6/)
- The UK Ombudsman's NHS Complaint Standards promote "early resolution", meaning complaints resolved quickly at the front line. — [PHSO Early resolution](https://www.ombudsman.org.uk/early-resolution)
- Mongolia: the Center for Health Development's *Health Indicators 2024* (published Oct 2025) reports that 621/621 public and 1,912/2,230 private facilities submitted data for 2024. It is the national source for bed, ALOS and utilisation indicators, but the tables could not be read in this session. — [ЭМХТ Health Indicators 2024 PDF](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf); English 2023 edition: [hdc.gov.mn 2023 English](https://www.hdc.gov.mn/media/files/last_eruul%20mendiin%20uzuulelt%202023_english_laast-8.13.pdf)
- ADB's working paper on rationalising Mongolia's hospital services contains public and private hospital-sector indicators (data to about 2018) and is useful context for bed-capacity KPIs. — [ADB: Rationalizing Mongolia's Hospital Services](https://www.adb.org/publications/rationalizing-mongolia-hospital-services)

### Inferences

#### Proposed KPI set: Hospital Director / CEO (10)
| # | KPI | Definition / formula | Type | Benchmark / target (if published) | Source |
|---|---|---|---|---|---|
| 1 | Bed occupancy rate | Occupied bed-days ÷ available bed-days × 100 | Efficiency (lag) | 85% often treated as an upper limit. OECD average 72% (2023) | [OECD 2025](https://www.oecd.org/en/publications/health-at-a-glance-2025_8f9e3f98-en/full-report/hospital-beds-and-occupancy_152d839e.html) |
| 2 | Average length of stay (ALOS) | Inpatient days ÷ discharges (by department) | Efficiency | Asia-Pacific acute average about 5.8 days. Compare with Mongolian national figures from ЭМХТ | [OECD Asia/Pacific 2025](https://www.oecd.org/en/publications/society-at-a-glance-asia-pacific-2025_24fa8f05-en/full-report/hospital-activities_5267fad9.html) |
| 3 | Bed turnover rate / turnover interval | Discharges ÷ average available beds (per period). Interval = (available − occupied bed-days) ÷ discharges | Efficiency | No published benchmark found | standard definition, no benchmark verified |
| 4 | Operating margin | (Operating revenue − operating expense) ÷ operating revenue × 100 | Financial | US median roughly 1–2.5% CYTD in 2026 (Kaufman Hall/Becker's; see Section 2) | see Section 2 |
| 5 | Days cash on hand | (Cash + short-term investments) ÷ (daily operating expense excluding depreciation) | Financial / liquidity | No figure verified this session | standard definition |
| 6 | Patient satisfaction / NPS | % top-box rating or NPS = % promoters − % detractors (0–10 "would recommend") | Patient | No hospital NPS benchmark verified | standard definition |
| 7 | Complaint acknowledgement and resolution time | % acknowledged ≤3 working days; % closed ≤20 working days | Patient / governance | 3 working days (England, by law); 20 working days (Scotland) | [SI 2009/309](https://legislation.gov.uk/uksi/2009/309/regulation/13/data.xht); [gov.scot](https://www.gov.scot/publications/help-guidance-handling-learning-feedback-comments-concerns-complaints-nhs-health-care-services/pages/6/) |
| 8 | Outpatient wait time (arrival to consultation) and days to 3rd next available appointment | Median minutes; days | Access | No validated international numeric target found | gap |
| 9 | Staff turnover rate | Leavers ÷ average headcount × 100 (annual) | People | US hospital-wide 18.3% (2024); RN 17.6% (2025) | see Section 3 |
| 10 | Theatre (OR) utilisation | Capped touch time ÷ planned session time × 100 | Efficiency | 85% (GIRFT), but this target is contested | [NHS England](https://www.england.nhs.uk/long-read/theatres-surgery-and-perioperative-care/); [PMC11488670](https://pmc.ncbi.nlm.nih.gov/articles/PMC11488670) |

#### Proposed KPI set: Medical Director / Deputy Director for Clinical Affairs (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Crude / risk-adjusted inpatient mortality | Deaths ÷ discharges × 100 (risk-adjusted where possible) | Outcome | none verified | standard definition |
| 2 | 30-day unplanned readmission rate | Unplanned readmissions within 30 days ÷ discharges | Outcome | none verified | standard definition |
| 3 | ALOS by specialty (vs national/peer) | as above | Efficiency | OECD Asia-Pacific about 5.8 days (acute) | [OECD](https://www.oecd.org/en/publications/society-at-a-glance-asia-pacific-2025_24fa8f05-en/full-report/hospital-activities_5267fad9.html) |
| 4 | Theatre capped utilisation | as above | Efficiency | 85% (GIRFT, contested) | [NHS England](https://www.england.nhs.uk/long-read/theatres-surgery-and-perioperative-care/) |
| 5 | On-the-day surgery cancellation rate | Cancellations on the day ÷ scheduled cases | Efficiency | NHS lists it as a theatre efficiency metric; no number verified | [NHS England](https://www.england.nhs.uk/long-read/theatres-surgery-and-perioperative-care/) |
| 6 | Healthcare-associated infection rate (e.g. CLABSI/SSI per 1,000 device-days / procedures) | events ÷ exposure × 1,000 | Safety | none verified this session | standard definition |
| 7 | Clinical guideline / protocol compliance (audit) | Compliant cases ÷ audited cases | Process | none | standard definition |
| 8 | Medical record completion within X hours of discharge | Complete records ÷ discharges | Process | none | standard definition |
| 9 | Clinical incident reporting rate | Reported incidents per 1,000 bed-days (a higher reporting rate usually means a healthier safety culture) | Safety culture | none verified | standard definition |
| 10 | Physician productivity (outpatient visits / surgeries per FTE) | Activity ÷ clinical FTE | Productivity | none | standard definition |

- For Mongolia, bed occupancy, ALOS and bed turnover are already reported nationally to ЭМХТ, so they are the most feasible "tier-1" KPIs and allow peer comparison across aimag and district hospitals.
- Theatre utilisation should be defined explicitly (capped vs uncapped, treatment of on-the-day cancellations), given the documented definitional inconsistency and criticism of the 85% target.

### Gaps
- Could not open the ЭМХТ 2024 PDF (host blocked), so no Mongolian bed occupancy, ALOS or bed turnover figures are reported here.
- No WHO numeric benchmark for bed turnover or ALOS was found. No validated international outpatient waiting-time target was found.
- No hospital NPS benchmark from a primary source was found.

---

## 2. Finance / accounting / revenue cycle: denial rate, days in AR, cost per case, operating margin (HFMA MAP Keys)

### Takeaway
HFMA MAP Keys (2023 edition) is the reference standard: 29 keys in 5 groups (Patient Access, Pre-Billing, Claims, Account Resolution, Financial Management), with Net Days in A/R = FM-1 and Remittance Denial Rate = AR-5. HFMA's Claim Integrity Task Force standardised the initial denial rate formula. US hospital operating margins in 2026 sit around 1–2.5% median year-to-date (Kaufman Hall), which is a thin context for targets.

### Cited Findings
- MAP Keys: 29 revenue-cycle keys in 5 groups (Patient Access, Pre-Billing, Claims, Account Resolution, Financial Management). Net Days in A/R is FM-1 and Remittance Denial Rate is AR-5. (Based on search summary; the PDF could not be opened.) — [HFMA 2023 Edition MAP Keys PDF](https://www.hfma.org/wp-content/uploads/2023/10/2023-Edition-MAP-Keys.pdf); [HFMA MAP Keys page](https://www.hfma.org/topics/map-keys/)
- Net Days in A/R = net A/R ÷ average daily net patient service revenue. — [HFMA: The KPIs that define revenue cycle excellence](https://www.hfma.org/revenue-cycle/the-kpis-that-define-revenue-cycle-excellence/)
- Initial denial rate (HFMA Claim Integrity Task Force): total initial denial claims ÷ total claims submitted. A dollar-based version uses gross charges, and claims submitted are averaged over the 3 months before the reporting month. — [HFMA Claim Integrity Task Force](https://www.hfma.org/guidance/standardizing-denial-metrics-revenue-cycle-benchmarking-process-improvement/)
- Secondary (trade press) benchmark: industry-average denial rate 5–10%, with <5% optimal. This is not an HFMA target. — [RevCycleIntelligence](https://revcycleintelligence.com/news/breaking-down-the-top-5-healthcare-revenue-cycle-kpis)
- Kaufman Hall National Hospital Flash Report 2026: June 2026 monthly operating margin index 4.5%, CYTD 2.5% (−6% vs H1 2025). Margins down about 5% YoY through May 2026. August 2026 median including allocations 1.8% (7.3% without allocations). Feb 2026 CYTD median 1.9%. (Figures assembled from news coverage of the flash reports.) — [Kaufman Hall news](https://www.kaufmanhall.com/news/hospital-finances-pace-below-2025-despite-slight-improvements-margins-and-expenses); [Becker's: Hospital profitability 2026](https://www.beckershospitalreview.com/finance/hospital-profitability-20-things-to-know-in-2026/); [Advisory Board Aug 2026](https://www.advisory.com/daily-briefing/2026/08/27/hospital-performance-ab-ec)
- Becker's lists a 1.2% median operating margin for all acute care providers in its 2026 benchmark list (a different dataset from Kaufman Hall). — [Becker's: 100 hospital financial benchmarks 2026](https://www.beckershospitalreview.com/finance/100-hospital-financial-benchmarks-2026/)

### Inferences

#### Proposed KPI set: Finance / Accounting / Revenue Cycle Manager (12)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Operating margin | (Operating revenue − operating expense) ÷ operating revenue | Financial (lag) | US median about 1–2.5% CYTD 2026 | [Kaufman Hall](https://www.kaufmanhall.com/news/hospital-finances-pace-below-2025-despite-slight-improvements-margins-and-expenses) |
| 2 | Net days in A/R (FM-1) | Net A/R ÷ avg daily net patient service revenue | Revenue cycle | MAP Key; numeric target not verified | [HFMA](https://www.hfma.org/revenue-cycle/the-kpis-that-define-revenue-cycle-excellence/) |
| 3 | Initial claim denial rate | Initial denied claims ÷ claims submitted (3-month avg denominator) | Revenue cycle | <5% "optimal"; 5–10% industry average (trade press) | [HFMA CITF](https://www.hfma.org/guidance/standardizing-denial-metrics-revenue-cycle-benchmarking-process-improvement/); [RevCycleIntelligence](https://revcycleintelligence.com/news/breaking-down-the-top-5-healthcare-revenue-cycle-kpis) |
| 4 | Remittance denial rate (AR-5) | Denied claims/charges at remittance ÷ total remitted | Revenue cycle | MAP Key | [HFMA MAP Keys PDF](https://www.hfma.org/wp-content/uploads/2023/10/2023-Edition-MAP-Keys.pdf) |
| 5 | Clean claim rate | Claims passing payer edits first time ÷ claims submitted | Process | MAP Key family (Claims group); target not verified | [HFMA MAP Keys](https://www.hfma.org/topics/map-keys/) |
| 6 | Discharged not final billed (DNFB) days | DNFB gross charges ÷ avg daily gross revenue | Process | MAP Key family (Pre-Billing); target not verified | [HFMA MAP Keys](https://www.hfma.org/topics/map-keys/) |
| 7 | A/R aged >90 days (% of total A/R) | A/R >90 days ÷ total A/R | Revenue cycle | MAP Key family (Account Resolution); target not verified | [HFMA MAP Keys](https://www.hfma.org/topics/map-keys/) |
| 8 | Cost to collect | Revenue-cycle cost ÷ total patient service cash collected | Efficiency | MAP Key family (Financial Management); target not verified | [HFMA MAP Keys](https://www.hfma.org/topics/map-keys/) |
| 9 | Cost per case (case-mix adjusted) | Total cost (direct + allocated) ÷ discharges (÷ case-mix index or DRG weight) | Efficiency | No benchmark verified. Requires costing system | standard definition |
| 10 | Point-of-service cash collection | POS collections ÷ total patient-liability cash | Revenue cycle | MAP Key family (Patient Access) | [HFMA MAP Keys](https://www.hfma.org/topics/map-keys/) |
| 11 | Budget variance (revenue / expense) | (Actual − budget) ÷ budget | Control | none | standard definition |
| 12 | Days cash on hand | (Cash + ST investments) ÷ daily operating expenses (excl. depreciation) | Liquidity | none verified | standard definition |

- Mongolian adaptation: in Mongolia, a large share of hospital revenue comes via the Health Insurance General Office (ЭМДЕГ) under DRG-type case payments. "Claim denial rate" would therefore be operationalised as the share of insurance case claims rejected or reduced by ЭМДЕГ review, and "days in AR" as days between case submission and insurance payment. This is an inference; Mongolian payer rules were not researched here.
- US operating-margin medians are not a direct target for Mongolian public hospitals. A local target such as "break-even or better on operating budget" is more realistic.

### Gaps
- Exact MAP Key formulas and numeric targets (clean claim rate, DNFB, cost to collect) could not be confirmed because hfma.org was not fetchable.
- No published cost-per-case benchmark applicable to Mongolia was found.

---

## 3. HR Manager: turnover, vacancy, time-to-fill, absenteeism, training hours, engagement

### Takeaway
The NSI 2026 National Health Care Retention Report (2025 data) gives the most current US anchors: RN turnover 17.6%, RN vacancy 8.6% (method changed), time to recruit an experienced RN 78 days, and cost of RN turnover $60,090. Hospital-wide turnover was 18.3% in 2024.

### Cited Findings
- RN turnover 17.6% in 2025 (up from 16.4% in 2024). Range 5.6%–40.0% by hospital size and geography. Highest by specialty: behavioral health 22.5%, emergency 20.7%. — [NSI National Health Care Retention Report](https://www.nsinursingsolutions.com/Documents/Library/NSI_National_Health_Care_Retention_Report.pdf); [Becker's: Cost of nurse turnover 2026](https://www.beckershospitalreview.com/workforce/the-cost-of-nurse-turnover-in-10-points-2026/)
- RN vacancy 8.6% (from 9.6%). NSI changed its calculation method, so the drop is not a clean comparison. 33.1% of hospitals report vacancy ≥10%. Average hospital has 43 unfilled RN FTEs. Magnet hospitals report 7.3%. — [NSI report](https://www.nsinursingsolutions.com/Documents/Library/NSI_National_Health_Care_Retention_Report.pdf)
- Time to recruit an experienced RN averaged 78 days (5 days faster than prior year). — [NSI report](https://www.nsinursingsolutions.com/Documents/Library/NSI_National_Health_Care_Retention_Report.pdf)
- Average cost of turnover per bedside RN: $60,090 (2025). — [Becker's 2026](https://www.beckershospitalreview.com/workforce/the-cost-of-nurse-turnover-in-10-points-2026/)
- Hospital-wide (all staff) turnover 18.3% in 2024. No 2025 figure was located. Becker's year-by-year table lists 9.6% vacancy for 2025, which conflicts with NSI's 8.6%. — [Becker's: Hospital nurse turnover, vacancy rates by year](https://www.beckershospitalreview.com/quality/nursing/hospital-nurse-turnover-vacancy-rates-by-year/)
- The balanced-scorecard review groups workforce KPIs under "HCW-centeredness". BSC implementations improved patient satisfaction and financial performance, and to a lesser extent improved healthcare-worker satisfaction. — [Amer et al. 2022, BMC HSR](https://bmchealthservres.biomedcentral.com/track/pdf/10.1186/s12913-022-07863-0.pdf); [PMC8758212](https://pmc.ncbi.nlm.nih.gov/articles/PMC8758212)

### Inferences

#### Proposed KPI set: HR Manager (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Staff turnover rate (total; voluntary) | Leavers ÷ average headcount × 100 (annual) | Retention | Hospital-wide 18.3% (US 2024) | [Becker's](https://www.beckershospitalreview.com/quality/nursing/hospital-nurse-turnover-vacancy-rates-by-year/) |
| 2 | RN turnover rate | as above, RNs only | Retention | 17.6% (US 2025) | [NSI](https://www.nsinursingsolutions.com/Documents/Library/NSI_National_Health_Care_Retention_Report.pdf) |
| 3 | First-year turnover | Leavers with <1 yr service ÷ new hires in period | Retention | not verified | standard definition |
| 4 | Vacancy rate | Vacant funded posts ÷ total funded posts × 100 | Staffing | RN 8.6% (US 2025); Magnet 7.3% | [NSI](https://www.nsinursingsolutions.com/Documents/Library/NSI_National_Health_Care_Retention_Report.pdf) |
| 5 | Time to fill | Days from requisition approval to offer acceptance (or start) | Recruitment | Experienced RN 78 days (US 2025) | [NSI](https://www.nsinursingsolutions.com/Documents/Library/NSI_National_Health_Care_Retention_Report.pdf) |
| 6 | Absenteeism / sickness absence rate | Days lost to unplanned absence ÷ available working days × 100 | Wellbeing | No current benchmark verified (NHS sickness absence search returned nothing) | standard definition |
| 7 | Training hours per FTE / mandatory training compliance | Total training hours ÷ FTE; staff with all mandatory modules current ÷ staff | Development | not verified | standard definition |
| 8 | Staff engagement score | Annual survey index (e.g. % favourable) | Engagement | not verified | standard definition |
| 9 | Overtime / agency (temporary) staff cost as % of payroll | Overtime + agency cost ÷ total pay cost | Cost | not verified | standard definition |
| 10 | Cost per turnover (or per hire) | Recruitment + onboarding + lost productivity costs ÷ leavers | Cost | $60,090 per RN (US) | [Becker's](https://www.beckershospitalreview.com/workforce/the-cost-of-nurse-turnover-in-10-points-2026/) |

- In Mongolia, turnover, vacancy, time-to-fill, absenteeism and training hours are all feasible from HR records. Engagement needs a simple annual survey instrument. US $ cost figures are not transferable, but the formula is.

### Gaps
- No current NHS or WHO sickness-absence benchmark was found in this session.
- No published hospital benchmark was found for training hours per FTE or for engagement scores.

---

## 4. Quality & Patient Safety Manager and Customer Relations / Complaints

### Takeaway
Complaint-handling timeliness has hard regulatory anchors in the UK (3 working days to acknowledge; 20 working days to investigate in Scotland). Quality and safety KPIs are well established in practice, but numeric benchmarks were not verified in this session. Several BSC studies list safety and patient-centredness among the 13 core dimensions.

### Cited Findings
- 3-working-day acknowledgement (England, SI 2009/309 reg 13(3)); NHS England policy applies the same standard. — [legislation.gov.uk](https://legislation.gov.uk/uksi/2009/309/regulation/13/data.xht); [NHS England complaints policy](https://www.england.nhs.uk/long-read/nhs-england-complaints-policy/)
- Scotland: acknowledge in writing within 3 days, investigate within 20 working days. — [gov.scot](https://www.gov.scot/publications/help-guidance-handling-learning-feedback-comments-concerns-complaints-nhs-health-care-services/pages/6/)
- PHSO Complaint Standards emphasise early (frontline) resolution. — [PHSO Early resolution](https://www.ombudsman.org.uk/early-resolution)
- A systematic review of 36 BSC implementations (797 KPIs in 45 subdimensions) consolidated them into 13 dimensions, including safety, patient-centredness, efficiency/effectiveness, financial, HCW-centredness, and technology/information systems. — [Amer et al. 2022](https://bmchealthservres.biomedcentral.com/track/pdf/10.1186/s12913-022-07863-0.pdf)

### Inferences

#### Proposed KPI set: Quality & Patient Safety Manager (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Incident reporting rate | Reported incidents ÷ 1,000 bed-days | Safety culture | not verified | standard definition |
| 2 | Serious / sentinel event count and RCA completion within 45 days | Count; RCAs completed on time ÷ events | Safety | not verified | standard definition |
| 3 | Patient falls with injury per 1,000 bed-days | events ÷ bed-days × 1,000 | Safety outcome | not verified | standard definition |
| 4 | Hospital-acquired pressure injury rate | new stage ≥2 ÷ patients audited (prevalence) | Safety outcome | not verified | standard definition |
| 5 | Hand hygiene compliance | Compliant opportunities ÷ observed opportunities (WHO 5 Moments observation) | Process | not verified | standard definition |
| 6 | HAI rate (SSI, CLABSI, CAUTI) | Infections ÷ procedures or device-days × 1,000 | Outcome | not verified | standard definition |
| 7 | Medication error rate | Reported medication errors ÷ 1,000 doses or bed-days | Safety | not verified | standard definition |
| 8 | Corrective/preventive action (CAPA) closure on time | CAPAs closed by due date ÷ CAPAs due | Process | not verified | standard definition |
| 9 | Accreditation / internal audit compliance score | Standards met ÷ standards assessed | Compliance | not verified | standard definition |
| 10 | 30-day readmission and inpatient mortality (monitored jointly with Medical Director) | see Section 1 | Outcome | not verified | standard definition |

#### Proposed KPI set: Customer Relations / Complaints Handling (8)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Complaint acknowledgement within 3 working days | Acknowledged ≤3 WD ÷ complaints received | Timeliness | 100% expected (regulatory deadline) | [SI 2009/309](https://legislation.gov.uk/uksi/2009/309/regulation/13/data.xht) |
| 2 | Complaint resolution within 20 working days | Closed ≤20 WD ÷ closed | Timeliness | 20 WD (Scotland standard) | [gov.scot](https://www.gov.scot/publications/help-guidance-handling-learning-feedback-comments-concerns-complaints-nhs-health-care-services/pages/6/) |
| 3 | Average complaint resolution time | Mean / median days receipt → closure | Timeliness | — | standard definition |
| 4 | Complaints per 1,000 patient contacts | Complaints ÷ (admissions + OP visits) × 1,000 | Volume | not verified | standard definition |
| 5 | Early (frontline) resolution rate | Complaints resolved at first point of contact ÷ total | Effectiveness | PHSO promotes early resolution; no number | [PHSO](https://www.ombudsman.org.uk/early-resolution) |
| 6 | Re-opened / escalated complaints | Escalated to regulator/ombudsman or re-opened ÷ closed | Quality | not verified | standard definition |
| 7 | Patient satisfaction / NPS | as in Section 1 | Experience | not verified | standard definition |
| 8 | Actions implemented from complaints ("you said, we did") | Improvement actions completed ÷ agreed | Learning | — | standard definition |

### Gaps
- No primary-source numeric benchmarks (AHRQ PSI rates, WHO hand-hygiene compliance targets, falls rates) were retrieved in this session. The report writer should not add numbers without a further search.
- No Mongolian complaints-handling time standard was researched. Mongolian law on citizens' petitions (Иргэдээс төрийн байгууллага... өргөдөл, гомдлыг шийдвэрлэх тухай хууль) likely sets response deadlines, but this was not verified.

---

## 5. Reception / Registration / Call Center

### Takeaway
HFMA's general guidance puts call abandonment below 5% (≤2% leading practice for scheduling, per a secondary summary) and about 80% of calls answered within 20 seconds. VA data show real-world hospital call centers often perform worse (ASA about 87 seconds, abandonment 12%), and abandonment was not clearly linked to patient-perceived access.

### Cited Findings
- HFMA general call-center standard: average wait 67 seconds; goal 80% of calls answered within 20 seconds. HFMA notes its figures are not industry-specific and that healthcare calls take longer. — [HFMA Q&A](https://www.hfma.org/topics/q_a/7256.html)
- Abandonment: <5% general goal, ≤2% leading practice for hospital scheduling calls (a vendor's summary of HFMA guidance). — [Commure: Healthcare call center metrics](https://www.commure.com/blog-agents/healthcare-call-center-metrics)
- VA facilities (Oct 2014): mean ASA 87.1 s (quartiles 34.7–107.7 s) and abandonment 12.0% (quartiles 6.1–16.3%). No clear association between abandonment and patients' perceived access or satisfaction. — [AJMC 2019](https://www.ajmc.com/view/call-center-performance-affects-patient-perceptions-of-access-and-satisfaction)
- UK NHS patient transport booking standard: 75% of calls answered within 20 seconds (booking-line, not porter). — (from search result referencing a [NWAS page](https://nwas.nhs.uk/?p=319); not opened)
- Patient Access is one of the 5 MAP Keys groups (registration accuracy and pre-registration rate measures belong here). — [HFMA MAP Keys PDF](https://www.hfma.org/wp-content/uploads/2023/10/2023-Edition-MAP-Keys.pdf)

### Inferences

#### Proposed KPI set: Reception / Registration / Call Center (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Call abandonment rate | Abandoned calls ÷ offered calls | Access | <5% (≤2% leading practice) | [Commure citing HFMA](https://www.commure.com/blog-agents/healthcare-call-center-metrics) |
| 2 | Average speed of answer (ASA) | Total wait seconds ÷ answered calls | Access | 80% in 20 s; avg ≤67 s | [HFMA Q&A](https://www.hfma.org/topics/q_a/7256.html) |
| 3 | Service level | Calls answered ≤20 s ÷ calls offered | Access | 80/20 | [HFMA Q&A](https://www.hfma.org/topics/q_a/7256.html) |
| 4 | First-call resolution | Calls resolved without callback/transfer ÷ calls handled | Effectiveness | not verified | standard definition |
| 5 | Registration wait time (arrival → registration complete) | Median minutes (queue system or HIS timestamps) | Access | not verified | standard definition |
| 6 | Registration error rate / demographic accuracy | Registrations with ≥1 error (ID, insurance, contact) ÷ audited registrations | Quality | MAP Keys Patient Access domain; number not verified | [HFMA MAP Keys](https://www.hfma.org/topics/map-keys/) |
| 7 | Insurance eligibility verified before service | Verified encounters ÷ total encounters | Revenue | not verified | standard definition |
| 8 | Duplicate medical record (MRN) creation rate | New duplicates ÷ new registrations | Data quality | not verified | standard definition |
| 9 | Appointment no-show rate | No-shows ÷ booked appointments | Access | not verified | standard definition |
| 10 | Front-desk courtesy score (survey item) | % top-box | Experience | not verified | standard definition |

- In Mongolia, duplicate patient records and registration ID errors directly affect insurance (ЭМД) claims and the national e-health systems, so registration error rate and duplicate-MRN rate are high-value, low-cost KPIs (inference).

### Gaps
- No primary HFMA document confirming the ≤2% abandonment figure was retrieved (vendor summary only).
- No benchmark for registration error rate or registration wait time was found.

---

## 6. IT / HIS Administrator

### Takeaway
No authoritative, independent healthcare IT benchmark was found. Commonly cited targets are ≥99.9% uptime for EHR/HIS (about 8.8 h downtime per year), with "five nines" (99.999%, about 5.26 min per year) as an aspirational level, plus first-contact resolution (vendor-cited industry average about 50%) and mean time to resolve (MTTR).

### Cited Findings
- Healthcare IT KPI guidance recommends ≥99.9% uptime and tracking whether downtime falls in critical windows such as clinic hours or billing cycles (vendor guidance). — [DAS Health: 5 IT KPIs](https://dashealth.com/blog/5-it-kpis-you-should-track-for-better-efficiency/)
- "Five nines" (99.999%) allows ≤5.26 minutes unplanned downtime per year. The CIO's performance focus is system availability and EHR latency (CAHIMS study guide, HIMSS certification prep material). — [CAHIMS study guide](https://open-exam-prep.com/study-guides/cahims/it-strategic-planning-and-governance/performance-metrics-and-quality-improvement)
- First-contact resolution is defined as the % of help-desk tickets resolved during the initial contact without escalation. A vendor claims a 50% "industry average" (unsourced). — [MedTech Solutions](https://medtechsolutions.com/resource-center/blog/how-service-desk-analytics-improve-health-it-roi/)
- MetricNet publishes medical-care service desk benchmarks (2014 deck; FCR among the metrics, no median extracted). — [MetricNet briefing (SlideShare)](https://de.slideshare.net/MetricNet/medical-care-benchmark-information-briefing-v6)

### Inferences

#### Proposed KPI set: IT / HIS Administrator (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | HIS/EHR availability (uptime) | (Scheduled time − unplanned downtime) ÷ scheduled time × 100 | Reliability | ≥99.9% (vendor guidance) | [DAS Health](https://dashealth.com/blog/5-it-kpis-you-should-track-for-better-efficiency/) |
| 2 | Unplanned downtime minutes in clinical hours | Sum of minutes | Reliability | — | [DAS Health](https://dashealth.com/blog/5-it-kpis-you-should-track-for-better-efficiency/) |
| 3 | First-contact resolution | Tickets resolved at first contact ÷ tickets | Service desk | about 50% (vendor claim) | [MedTech Solutions](https://medtechsolutions.com/resource-center/blog/how-service-desk-analytics-improve-health-it-roi/) |
| 4 | Mean time to resolve (MTTR) by priority | Σ(resolve − open time) ÷ tickets | Service desk | — | [CAHIMS guide](https://open-exam-prep.com/study-guides/cahims/it-strategic-planning-and-governance/performance-metrics-and-quality-improvement) |
| 5 | SLA compliance | Tickets resolved within priority SLA ÷ tickets | Service desk | not verified | standard definition |
| 6 | Data security incidents / breaches | Count of confirmed incidents (and records affected) per quarter | Security | target 0 breaches (normative) | standard definition |
| 7 | Patch compliance | Endpoints/servers with critical patches ≤30 days ÷ total | Security | not verified | standard definition |
| 8 | Backup success and restore test rate | Successful backups ÷ scheduled; quarterly restore tests passed | Resilience | not verified | standard definition |
| 9 | Phishing simulation click rate / security training completion | Clicks ÷ emails sent; trained staff ÷ staff | Security culture | not verified | standard definition |
| 10 | User access review completion / orphan accounts | Accounts reviewed ÷ accounts; leavers' accounts disabled within 24 h | Security / privacy | not verified | standard definition |

- For Mongolian hospitals, patient-data confidentiality obligations (Хүний хувийн мэдээлэл хамгаалах тухай хууль, 2021) make access-review and incident KPIs important. The law is noted from background knowledge and was not verified in this session.

### Gaps
- No HIMSS-published uptime or service-desk benchmark was found. No independent healthcare FCR median was found.

---

## 7. Procurement / Supply Chain / Warehouse (incl. pharmacy store)

### Takeaway
AHRMM's "Keys for Supply Chain Excellence" provides standard definitions (for example, inventory turns = supply expense ÷ average inventory, with the warning that maximising turns is not the goal). Secondary sources cite 3–5 inventory turns per year and 93–98% fill rate. The USAID/GHSC KPI set is well suited to resource-limited settings (stock-outs of tracer items, order fill rate, emergency orders).

### Cited Findings
- AHRMM inventory turns = total inventory supply expense ÷ average inventory value. Higher is favourable, but "maximizing turns is not the desired outcome", and turns must be balanced with having product on hand. — [AHRMM Finance: Inventory Turns](https://www.ahrmm.org/system/files/media/file/2023/11/Finance-Inventory-Turns.pdf); [AHRMM Keys](https://www.ahrmm.org/keys)
- Benchmarks from a vendor citing AHRMM: 3–5 inventory turns per year; supplier fill rate 93–98%. Stock-out is the inverse of fill rate. — [MediGroup](https://www.medigroup.com/?p=4733)
- GHSC KPI set: stock-out rate per tracer commodity per level, order fill rate, emergency-order share. — [GHSC 5 Key Performance Indicators 2018](https://www.ghsupplychain.org/sites/default/files/2019-07/5-Key%20Performance%20Indicators-2018.pdf)
- A 2024 BMC HSR review identified 64 hospital supply chain KPIs and concluded a standardised KPI development method is still needed. — [PMC11654143](https://pmc.ncbi.nlm.nih.gov/articles/PMC11654143/)
- GHX recommends benchmarking against peers of similar size and product mix and focusing on a small set of achievable KPIs. — [GHX supply chain metrics guide](https://ghx.com/the-healthcare-hub/healthcare-supply-chain-metrics-guide)

### Inferences

#### Proposed KPI set: Procurement / Supply Chain / Warehouse (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Stock-out rate (tracer items) | Tracer items with zero stock on check day ÷ tracer items checked | Availability | target ≈0 for vital items (normative) | [GHSC](https://www.ghsupplychain.org/sites/default/files/2019-07/5-Key%20Performance%20Indicators-2018.pdf) |
| 2 | Inventory turnover | Annual supply expense ÷ average inventory value | Efficiency | 3–5 turns/yr (secondary) | [AHRMM](https://www.ahrmm.org/system/files/media/file/2023/11/Finance-Inventory-Turns.pdf); [MediGroup](https://www.medigroup.com/?p=4733) |
| 3 | Days of inventory on hand | Average inventory ÷ avg daily usage | Efficiency | — | standard definition |
| 4 | Supplier fill rate | Order lines filled complete first time ÷ lines ordered | Supplier | 93–98% | [MediGroup](https://www.medigroup.com/?p=4733) |
| 5 | Procurement lead time | Days from approved requisition (or PO) to receipt | Timeliness | not verified | standard definition |
| 6 | Emergency / unplanned orders share | Emergency orders ÷ total orders | Planning | — | [GHSC](https://www.ghsupplychain.org/sites/default/files/2019-07/5-Key%20Performance%20Indicators-2018.pdf) |
| 7 | Expired / wasted stock value | Expired stock value ÷ total inventory value (or ÷ purchases) | Waste | not verified | standard definition |
| 8 | Inventory record accuracy | Items where physical count = system ÷ items counted | Control | not verified | standard definition |
| 9 | Supply expense per adjusted patient day / per case | Supply cost ÷ adjusted patient days | Cost | not verified | standard definition (AHRMM Keys family) |
| 10 | Contract / tender compliance | Spend through approved contracts ÷ total spend | Governance | not verified | standard definition |

- For Mongolia, the GHSC-style tracer-item stock-out and expiry KPIs are most feasible and relevant (import dependence, long lead times), more so than US inventory-turn norms.

### Gaps
- AHRMM's own numeric benchmarks (behind membership) were not accessed. The 3–5 turns and 93–98% figures are secondary.

---

## 8. Biomedical Engineering (HTM)

### Takeaway
The firmest benchmark is **100% completion of scheduled/manufacturer-recommended maintenance** for high-risk equipment (CMS/AAMI context), with local exception limits (for example, "could not locate" <5%). There is no authoritative AAMI uptime benchmark. Uptime, MTTR and MTBF are defined in peer-reviewed work (Careggi University Hospital).

### Cited Findings
- AAMI-linked standards supporting CMS requirements call for a 100% completion rate of manufacturer-recommended testing and maintenance. HTM professionals still debate whether this equals completing 100% of scheduled PMs. An AAMI guide distinguishes "PM complete" from "PM compliant". — [24x7 Magazine](https://24x7mag.com/maintenance-strategies/preventive-maintenance/cracking-the-code-to-compliant-pms)
- Banner Health HTM example: 100% SM completion target for high-risk and non-high-risk equipment, with "could not locate" and in-use exceptions capped at <5% of scheduled work orders. — [MedWrench: Equipment service KPIs](https://www.medwrench.com/article/58683/equipment-service-kpis)
- Uptime = (total time − non-operational time) ÷ total time, defined as actual equipment availability vs requirement. Proposed KPI set includes downtime, MTTR, MTBF, failure rates and scheduled-maintenance coverage. — [Iadanza et al., Evidence-based medical equipment management (PMC6791913)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6791913/)
- A vendor claims 99.8% uptime for critical equipment with CMMS (marketing, not a benchmark). — [Oxmaint](https://oxmaint.com/article/medical-equipment-maintenance-cmms)

### Inferences

#### Proposed KPI set: Biomedical Engineering (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Scheduled (planned) maintenance completion, high-risk | High-risk PMs completed in window ÷ due | Compliance | 100% | [24x7](https://24x7mag.com/maintenance-strategies/preventive-maintenance/cracking-the-code-to-compliant-pms) |
| 2 | PM completion, all equipment | PMs completed ÷ due | Compliance | 100% target; exceptions <5% | [MedWrench](https://www.medwrench.com/article/58683/equipment-service-kpis) |
| 3 | Equipment uptime (critical devices) | (Total − downtime) ÷ total time | Availability | no authoritative number | [PMC6791913](https://pmc.ncbi.nlm.nih.gov/articles/PMC6791913/) |
| 4 | Mean time to repair (MTTR) | Σ repair times ÷ repairs | Responsiveness | — | [PMC6791913](https://pmc.ncbi.nlm.nih.gov/articles/PMC6791913/) |
| 5 | Mean time between failures (MTBF) | Operating time ÷ failures | Reliability | — | [PMC6791913](https://pmc.ncbi.nlm.nih.gov/articles/PMC6791913/) |
| 6 | Response time to corrective request | Request → technician on site (median minutes/hours) | Responsiveness | not verified | standard definition |
| 7 | Equipment inventory accuracy ("could not locate") | Unlocated devices ÷ scheduled WOs | Control | <5% | [MedWrench](https://www.medwrench.com/article/58683/equipment-service-kpis) |
| 8 | Repeat failure rate (same device within 30 days) | Repeat corrective WOs ÷ corrective WOs | Quality | not verified | standard definition |
| 9 | Service cost ratio (COSR) | Annual service cost ÷ acquisition cost of equipment base | Cost | not verified | standard definition |
| 10 | Device-related incidents / recalls actioned | Incidents; recall actions completed ÷ applicable | Safety | not verified | standard definition |

### Gaps
- The AAMI PM completion/compliance formulas (paid guide) were not accessed. No independent uptime benchmark was found.

---

## 9. Facilities / Maintenance (Engineering, Energy)

### Takeaway
ASHE (with IFMA's Health Care Council) publishes O&M benchmarks, and ASHE's Energy to Care programme and ENERGY STAR use Energy Use Intensity (EUI) as the core facilities KPI. A 2025 UK study reports average NHS acute-hospital EUI of 211 kWh/m² (2024/25). NHS estates have cut running costs by 17% (about £2.24 bn).

### Cited Findings
- ASHE/IFMA Health Care Council benchmarking report on operations and maintenance includes utility consumption and Energy Use Index sections (numbers not extracted). — [ASHE Benchmarks for Health Care Facilities](https://www.ashe.org/system/files/ashe/reportombenchmarks.pdf)
- EUI is documented by EPA ENERGY STAR and ASHE Energy to Care metrics. One facilities leader cites the benchmark as a national target grounded in engineering principles. Work-order completion rate and PM outcomes are listed as key KPIs. — [HFM Magazine: Defining and pursuing operational excellence](https://hfmmagazine.com/node/699003)
- ASHE guidance on measuring and benchmarking energy purchases. — [ASHE: Measure and Benchmark Energy Purchases](https://www.ashe.org/system/files/media/file/2022/04/23_Measure_and_Benchmark_Energy_Purchases_final.pdf)
- EUI method: total annual energy ÷ floor area (LBNL hospital benchmarking protocol). — [LBNL/UNT](https://digital.library.unt.edu/ark:/67531/metadc929255/m2/1/high_res_d/974318.pdf)
- Average NHS acute hospital EUI 211 kWh/m² in 2024/25. — [Univ. of Glasgow eprint 386100](https://eprints.gla.ac.uk/386100/1/386100.pdf)
- NHS estates and facilities cut ongoing costs by 17% (about £2.24 bn, about £16 per attendance) while activity rose 11%. — [NHS England: Delivering productivity through the NHS estate](https://www.england.nhs.uk/long-read/delivering-productivity-through-the-nhs-estate/)
- A vendor suggests a ≥90% PM compliance floor for facilities (vendor, not ASHE). — [GoFMX facilities KPIs](https://www.gofmx.com/blog/facilities-management-kpis/)
- The NHS Premises Assurance Model (PAM) is the NHS self-assessment framework for estate safety and efficiency. — [NHS PAM guidance 2016](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/496362/NHS_Premises_Assurance_Model_guidance_2016_A.pdf)

### Inferences

#### Proposed KPI set: Facilities / Maintenance (10)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Energy use intensity (EUI) | Annual energy (kWh, all fuels incl. district heat) ÷ gross floor area (m²) | Sustainability / cost | NHS acute avg 211 kWh/m² (UK climate) | [Glasgow](https://eprints.gla.ac.uk/386100/1/386100.pdf); [HFM](https://hfmmagazine.com/node/699003) |
| 2 | Utility cost per m² / per patient day | Utility spend ÷ m² or bed-days | Cost | not verified | standard definition |
| 3 | Planned maintenance (PPM) completion | PPMs completed on time ÷ scheduled | Compliance | ≥90% (vendor) | [GoFMX](https://www.gofmx.com/blog/facilities-management-kpis/) |
| 4 | Work order completion rate | WOs closed in period ÷ WOs opened | Responsiveness | KPI listed by ASHE-linked article; number not verified | [HFM](https://hfmmagazine.com/node/699003) |
| 5 | Reactive WO response/complete time by priority | Median hours request → attendance / closure | Responsiveness | not verified | standard definition |
| 6 | Planned : reactive maintenance ratio | Planned hours ÷ total maintenance hours | Maturity | not verified | standard definition |
| 7 | Critical system failures (power, medical gas, HVAC in OR, water) | Count of unplanned outages; generator test compliance | Safety | not verified | standard definition |
| 8 | Statutory compliance (fire, lifts, pressure vessels, Legionella/water safety tests) | Inspections current ÷ required | Compliance | 100% (normative) | [NHS PAM](https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/496362/NHS_Premises_Assurance_Model_guidance_2016_A.pdf) |
| 9 | Maintenance cost per m² | Maintenance spend ÷ GIA m² | Cost | not verified (ASHE report has data) | [ASHE](https://www.ashe.org/system/files/ashe/reportombenchmarks.pdf) |
| 10 | Backlog maintenance (risk-adjusted) | Cost to remedy outstanding high/significant-risk items | Asset condition | not verified | [NHS England estate](https://www.england.nhs.uk/long-read/delivering-productivity-through-the-nhs-estate/) |

- For Mongolia (district heating, a cold climate, older Soviet-era buildings), heating energy per m² and heating-season outage KPIs are particularly relevant. EUI benchmarks from the UK/US are not climate-comparable and should be used as a trend indicator only (inference).

### Gaps
- ASHE Energy to Care numeric targets and the ASHE/IFMA O&M benchmark values were not extracted.

---

## 10. Housekeeping / Environmental Services (EVS)

### Takeaway
Cited anchors: AHE-recommended times of about 25–30 min for an occupied-room clean and about 40–45 min for a discharge (terminal) clean; a commonly cited 60-minute total discharge-room turnaround with ≤20-minute response (single-institution source). Cost benchmark: 2014/15 NHS median £38/m² for cleaning.

### Cited Findings
- AHE recommended practice: occupied room clean about 25–30 min; terminal/discharge clean about 40–45 min, adjusted for room size, high-touch surfaces and furniture. — [Infection Control Today: Room turnover times](https://www.infectioncontroltoday.com/view/room-turnover-times-trash-and-dash-approach-jeopardizes-patient-outcomes)
- University of Utah Health cites a "national benchmark" of 60 min total turnaround and 20 min response (EVS arrival). Its baseline was nearly 2 h, with about 40 min of actual cleaning. The origin of the national figures is not stated. — [U of Utah Health Accelerate](https://accelerate.uofuhealth.utah.edu/connect/the-culture-advantage-how-evs-transformed-room-turn-time)
- Local target example: discharge cleaning started within 20 min of checkout. Reported 2/231 rooms missed in mid-May–June 2018 (Maine Medical Center, via HFM). — [HFM Magazine: Data-driven approach to ES operations](https://www.hfmmagazine.com/articles/2514-a-data-driven-approach-to-es-operations)
- ChristianaCare: discharge clean about 30 min once housekeeping arrives; about 45 min after infectious-disease discharge. — [ChristianaCare News](https://news.christianacare.org/?p=9105)
- MD Anderson defines EVS turnaround as cleaning request → room released to bed control. — [SHM abstract](https://shmabstracts.org/abstract/accelerating-care-spotless-turnover-to-smooth-handover-2/)
- NHS 2014/15 median cleaning cost about £38 per m² (Carter-era benchmark, reported in an NHS England estates productivity paper). — [NHS England estate productivity](https://www.england.nhs.uk/long-read/delivering-productivity-through-the-nhs-estate/); [Carter Review exec summary](https://assets.publishing.service.gov.uk/media/5a75a568ed915d6faf2b4984/Carter_Review_-_executive_summary.pdf)

### Inferences

#### Proposed KPI set: Housekeeping / EVS (9)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Discharge room turnaround time | Bed-dirty notification → bed clean/released (median min) | Flow | 60 min (single-site "national" claim) | [U of Utah](https://accelerate.uofuhealth.utah.edu/connect/the-culture-advantage-how-evs-transformed-room-turn-time) |
| 2 | EVS response time | Notification → cleaner arrival | Flow | ≤20 min | [U of Utah](https://accelerate.uofuhealth.utah.edu/connect/the-culture-advantage-how-evs-transformed-room-turn-time); [HFM](https://www.hfmmagazine.com/articles/2514-a-data-driven-approach-to-es-operations) |
| 3 | Terminal clean duration | Arrival → completion | Productivity / quality | about 40–45 min (AHE) | [ICT](https://www.infectioncontroltoday.com/view/room-turnover-times-trash-and-dash-approach-jeopardizes-patient-outcomes) |
| 4 | Cleaning audit score | Elements passing visual / ATP / fluorescent-marker audit ÷ elements audited | Quality | none verified | standard definition |
| 5 | High-touch surface cleaning compliance (fluorescent marker removal) | Marks removed ÷ marks placed | Infection prevention | none verified | standard definition |
| 6 | Patient survey: room cleanliness | % top-box | Experience | none verified | standard definition |
| 7 | Cleaning cost per m² | Cleaning spend ÷ cleaned m² | Cost | NHS median about £38/m² (2014/15) | [NHS England](https://www.england.nhs.uk/long-read/delivering-productivity-through-the-nhs-estate/) |
| 8 | Isolation/C. diff rooms cleaned with correct protocol | Compliant ÷ audited | Infection prevention | none | standard definition |
| 9 | Healthcare waste segregation compliance | Correctly segregated bags ÷ audited bags | Safety / environment | none | standard definition |

### Gaps
- The AHE primary practice-guidance document was not accessed directly (figures via trade press). No validated cleaning-audit pass threshold was found.

---

## 11. Food Services / Kitchen and Laundry / Linen

### Takeaway
Food: the key published metrics are plate waste (by weighing or visual estimation), cost per patient day or per meal (historical NHS: £10.48 per inpatient day in 2013-14; median £2.70 per meal in 2014/15), and patient-rated temperature and taste. NHS national standards require monitoring and reducing food waste. Laundry: linen pounds per adjusted patient day is the standard KPI, with secondary targets of <12 lb/APD (or <15 lb/patient day). AHRMM's metric sheet states the opposite direction ("higher is better"), so that conflict should be flagged.

### Cited Findings
- English NHS national standards for healthcare food and drink require organisations to monitor, manage and actively reduce food waste (production, plate waste, unserved meals). — [NHS England: National standards for healthcare food and drink](https://www.england.nhs.uk/long-read/national-standards-for-healthcare-food-and-drink/)
- Plate waste methods: visual estimation (0/25/50/75/100%) or weighing. Examples: 28% average waste (visual, 33-bed Canadian facility); 1,098 kg over 5 days (250-bed US hospital). — [Frontiers in Nutrition 2025](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2025.1715385/full)
- Example hospital food-waste figures: 198 g/patient/day (plate waste 70% of meal waste); 0.123 kg/patient/day (case summaries in the EU Food Loss & Waste Prevention Hub). — [EU FLW Hub attachment](https://ec.europa.eu/food/safety/food_waste/eu-food-loss-waste-prevention-hub/attachment/download/3830)
- Plate waste per menu item = weighed waste ÷ trays collected. Consumption = portion − average waste. Inpatients judge food service on taste, nutrition, sanitation, temperature, portion, meal time and server attitude. — [Korea Science](https://koreascience.kr/article/JAKO201027040785605.pdf)
- Manitoba CQI audits score food on 6 categories, including temperature (0–2 scale). — [WRHA Food Service CQI](https://www.wrha.mb.ca/extranet/nutrition/FSM-CQI.php)
- Benchmarking via patient survey items (taste, temperature, courtesy, tray accuracy). — [Gordon Food Service](https://gfs.com/en-us/ideas/how-set-healthcare-food-service-operation-benchmarks)
- HSE Ireland method for assessing overall food waste. — [HSE](https://www.hse.ie/eng/about/who/healthbusinessservices/national-health-sustainability-office/files/how-to-assess-overall-food-waste.pdf)
- Historical NHS: average daily cost of feeding one inpatient rose £0.61 to £10.48 (2013-14), including staff costs. — [ERIC 2013-14](https://assets.publishing.service.gov.uk/media/5a7ed27fe5274a2e87db2208/ERIC_2013-14.pdf)
- 2014/15 median £2.70 per meal. — [NHS England estate productivity](https://www.england.nhs.uk/long-read/delivering-productivity-through-the-nhs-estate/)
- Linen: pounds per adjusted patient day (PPAPD) = clean processed pounds ÷ adjusted patient days. AHRMM states "higher the value the better". — [AHRMM Linen PPAPD sheet](https://WWW.AHRMM.ORG/system/files/media/file/2023/11/Environmental-Sustainability-Linen-Pounds-Per-Adjusted-Patient-Day.pdf); contradicted by: Becker's (citing a 2015 CFO report) targets of <15 lb per patient day and <12 lb per adjusted patient day (lower is better). — [Becker's: Washing out unnecessary linen costs](https://www.beckershospitalreview.com/finance/washing-out-unnecessary-linen-costs/)
- Real-world: UNMC 22 → 16.5 lb/APD after reduction effort. Castle Rock Adventist benchmark 13.08 lb/APD. An industry speaker warns that "best practice" figures are often desired goals. — [UNMC LiveGreen](https://www.unmc.edu/newsroom/?p=53307); [Stryker Castle Rock case](https://stryker.com/content/dam/stryker/acute-care/case-studies/Castle-Rock-Mistral-Air-Financial-Outcome-Story_MistralAir.pdf); [American Laundry News](https://americanlaundrynews.com/node/90690)

### Inferences

#### Proposed KPI set: Food Services / Kitchen (9)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Plate waste % | Weighed (or visually estimated) uneaten food ÷ food served | Waste / nutrition | Example 28%; no standard | [Frontiers 2025](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2025.1715385/full) |
| 2 | Total food waste per patient-day (g) | Production + plate + unserved waste ÷ bed-days | Waste | Examples 123–198 g/pt/day | [EU FLW Hub](https://ec.europa.eu/food/safety/food_waste/eu-food-loss-waste-prevention-hub/attachment/download/3830) |
| 3 | Food cost per patient-day | Food (+ labour) cost ÷ inpatient days | Cost | NHS £10.48 (2013-14, historical) | [ERIC 2013-14](https://assets.publishing.service.gov.uk/media/5a7ed27fe5274a2e87db2208/ERIC_2013-14.pdf) |
| 4 | Cost per meal | Total catering cost ÷ meals served | Cost | NHS median £2.70 (2014/15) | [NHS England](https://www.england.nhs.uk/long-read/delivering-productivity-through-the-nhs-estate/) |
| 5 | Meal temperature compliance at point of service | Trays within safe hot/cold range ÷ trays tested | Food safety / quality | 100% (general catering guidance, not hospital standard) | [WRHA CQI](https://www.wrha.mb.ca/extranet/nutrition/FSM-CQI.php) |
| 6 | Tray / diet accuracy | Trays matching diet order (incl. allergens, therapeutic diets) ÷ trays audited | Safety | none verified | [GFS](https://gfs.com/en-us/ideas/how-set-healthcare-food-service-operation-benchmarks) |
| 7 | Patient food satisfaction (taste, temperature) | % top-box | Experience | none verified | [GFS](https://gfs.com/en-us/ideas/how-set-healthcare-food-service-operation-benchmarks) |
| 8 | Meal delivery on time | Trays delivered within scheduled window ÷ trays | Timeliness | none | standard definition |
| 9 | Kitchen hygiene inspection score / food-safety (HACCP) non-conformities | Audit score; NCs per audit | Compliance | none | standard definition |

#### Proposed KPI set: Laundry / Linen (8)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Linen kg (lb) per adjusted patient day | Clean processed weight ÷ adjusted patient days | Utilisation / cost | <12 lb (about 5.4 kg)/APD; <15 lb (about 6.8 kg)/patient day (secondary). Note the AHRMM direction conflict | [Becker's](https://www.beckershospitalreview.com/finance/washing-out-unnecessary-linen-costs/); [AHRMM](https://WWW.AHRMM.ORG/system/files/media/file/2023/11/Environmental-Sustainability-Linen-Pounds-Per-Adjusted-Patient-Day.pdf) |
| 2 | Laundry cost per kg processed | Total laundry cost ÷ kg processed | Cost | not verified | standard definition |
| 3 | Rewash / reject rate | Items re-washed or rejected ÷ items processed | Quality | not verified | standard definition |
| 4 | Linen loss / replacement rate | Linen items purchased to replace lost/damaged ÷ circulating stock | Cost | not verified | standard definition |
| 5 | On-time delivery / par-level fill | Ward par levels met at delivery ÷ deliveries | Service | not verified | standard definition |
| 6 | Turnaround time (soiled pickup → clean return) | Hours | Service | not verified | standard definition |
| 7 | Infectious linen handling compliance | Correctly bagged/segregated ÷ audited | Infection prevention | not verified | standard definition |
| 8 | Water / energy per kg linen | Litres or kWh ÷ kg processed | Sustainability | not verified | standard definition |

- For a Mongolian hospital, kg-based linen metrics and cost per kg are easy to collect (scale at laundry). Food cost per patient-day is already tracked in many public hospitals via the meal-allowance budget norm (inference; not verified).

### Gaps
- No current (post-2015) NHS ERIC/Model Hospital food cost per patient-day value was retrieved. The Model Hospital dashboard requires login.
- No laundry rewash/reject benchmark was found.

---

## 12. Security and Patient Transport / Porters

### Takeaway
Security: IAHSS Foundation Crime Surveys provide incident-rate benchmarks per 100 licensed beds (violent crime 1.9/100 beds; simple assault about 22–22.9/100 beds; disorderly conduct 41.28/100 beds in 2024) and staffing (about 9.5–10.2 security FTE per 100 beds). Porters: no national standard was found. Published local targets include a 35- or 45-minute end-to-end transport, about 10–11-minute porter response, and a 24.75-minute turnaround attributed to NAHTM.

### Cited Findings
- IAHSS 2023 survey: violent crime 1.9 per 100 beds (78% aggravated assaults); simple assault 22 per 100 beds; within the workplace-violence subset, 93% of simple assaults were directed at staff. Security staffing averaged 9.5 FTE per 100 beds. — [IAHSS Foundation 2023 Healthcare Crime Survey](https://iahssf.org/assets/2023-Healthcare-Crime-Survey.pdf)
- 2024 survey: 10.2 FTE security employees per 100 beds. Hospitals reporting staffing as "difficult" averaged 10 personnel/100 beds vs 7.7 for "easy". — [IAHSS Foundation 2024 Crime Survey](https://iahssf.org/assets/2024-IAHSS-Foundation-Crime-Survey.pdf)
- 2025 edition (calendar 2024): disorderly conduct 41.28 per 100 beds (highest category); simple assault weighted 22.9 per 100 beds. — [IAHSS news](https://www.iahss.org/news/news.asp?id=659081)
- Rate formula: (incidents ÷ licensed beds) × 100. Workplace-violence typology Types 1–4 (Type 2 = by patients/visitors). — [IAHSS 2024 survey](https://iahssf.org/assets/2024-IAHSS-Foundation-Crime-Survey.pdf)
- Porters: Singapore General Hospital average porter response time 11.12 min (jobs requiring trolleys), with a target to cut it 15% in 6 months. — [SGH poster SHM2024](https://singhealthacademy.edu.sg/Documents/SHM2024/SHM2024%20Posters/Operations/SHM_OP075%20-%20Quek%20Bak%20Siang_SGH%20-%20Implementation%20of%20Equipment%20Trolley%20Management%20System.pdf)
- Baptist Memphis 35-minute transport goal (63% of transports missed it). — [U Arkansas / Baptist poster 2022](https://industrial-engineering.uark.edu/academics/undergraduate-program/baptist-poster-2022.pdf)
- Proximity-based assignment cut transports exceeding a 45-minute target by 16% (relative). — [JoVE / study 40343483](https://visualize.jove.com/40343483)
- GBMC: request → assignment benchmark 9.75 min; turnaround goal 24.75 min attributed to the National Association of Healthcare Transport Management (not independently verified). — [GBMC poster](https://www.gbmc.org/sites/default/files/hg_features/mercury_services/71fb6b421212f241db7ef06cb1165629.pdf)
- RTLS improves porter efficiency (peer-reviewed). — [PMC11495421](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11495421/)

### Inferences

#### Proposed KPI set: Security (8)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Violent incidents per 100 beds | (Violent incidents ÷ licensed beds) × 100 | Safety | 1.9 (US 2023) | [IAHSS 2023](https://iahssf.org/assets/2023-Healthcare-Crime-Survey.pdf) |
| 2 | Assaults on staff per 100 beds (Type 2 WPV) | as above | Staff safety | Simple assault about 22–22.9/100 beds; 93% vs staff | [IAHSS](https://iahssf.org/assets/2023-Healthcare-Crime-Survey.pdf) |
| 3 | Disorderly conduct incidents per 100 beds | as above | Safety | 41.28 (US 2024) | [IAHSS 2025](https://www.iahss.org/news/news.asp?id=659081) |
| 4 | Security response time to emergency call (code) | Call → officer on scene (median min) | Responsiveness | not found | gap |
| 5 | Security staffing per 100 beds | Security FTE ÷ beds × 100 | Resource | 9.5–10.2 | [IAHSS 2024](https://iahssf.org/assets/2024-IAHSS-Foundation-Crime-Survey.pdf) |
| 6 | Theft / property loss incidents | Count & value per quarter | Asset protection | not verified | standard definition |
| 7 | Access-control / CCTV system availability | Uptime % of cameras/doors | Reliability | not verified | standard definition |
| 8 | Staff de-escalation training coverage | Trained high-risk-area staff ÷ staff | Prevention | not verified | standard definition |

#### Proposed KPI set: Patient Transport / Porters (8)
| # | KPI | Definition / formula | Type | Benchmark | Source |
|---|---|---|---|---|---|
| 1 | Porter response time | Request → porter assigned/arrives (median min) | Responsiveness | about 10–11 min observed (SGH 11.12; GBMC 9.75 request-assignment) | [SGH](https://singhealthacademy.edu.sg/Documents/SHM2024/SHM2024%20Posters/Operations/SHM_OP075%20-%20Quek%20Bak%20Siang_SGH%20-%20Implementation%20of%20Equipment%20Trolley%20Management%20System.pdf); [GBMC](https://www.gbmc.org/sites/default/files/hg_features/mercury_services/71fb6b421212f241db7ef06cb1165629.pdf) |
| 2 | Total transport turnaround | Request → patient delivered (median min) | Flow | 24.75 min (NAHTM, unverified); local goals 35–45 min | [GBMC](https://www.gbmc.org/sites/default/files/hg_features/mercury_services/71fb6b421212f241db7ef06cb1165629.pdf); [Baptist](https://industrial-engineering.uark.edu/academics/undergraduate-program/baptist-poster-2022.pdf) |
| 3 | % transports within target time | On-time transports ÷ total | Flow | — | [JoVE](https://visualize.jove.com/40343483) |
| 4 | Transports per porter per shift | Completed jobs ÷ porter shifts | Productivity | not verified | standard definition |
| 5 | Delayed procedures due to transport | Procedures (OR, imaging) delayed by late porter ÷ procedures | Impact | not verified | standard definition |
| 6 | Patient handling incidents (falls/injuries during transport) | Count per 1,000 transports | Safety | not verified | standard definition |
| 7 | Equipment availability (wheelchairs/trolleys) | Requests met without wait ÷ requests | Resource | — | [SGH](https://singhealthacademy.edu.sg/Documents/SHM2024/SHM2024%20Posters/Operations/SHM_OP075%20-%20Quek%20Bak%20Siang_SGH%20-%20Implementation%20of%20Equipment%20Trolley%20Management%20System.pdf) |
| 8 | Specimen / document courier on-time rate | On-time deliveries ÷ total | Service | not verified | standard definition |

### Gaps
- No IAHSS security response-time benchmark was found. No primary NAHTM standard was found. Porter metrics depend on having a request log (paper or HIS module), which is feasible in Mongolia with a simple dispatch log.

---

## 13. Balanced Scorecard for Hospital Executives

### Takeaway
A 2022 systematic review (36 BSC implementations, 797 KPIs) shows that hospital BSCs extend Kaplan–Norton's 4 perspectives to about 13 dimensions. Financial, efficiency/effectiveness, patient-centredness, HCW-centredness, safety and IT are the most common, and many add external/managerial perspectives. BSCs are associated with improved financial performance and patient satisfaction.

### Cited Findings
- 33 studies, 36 BSC implementations, 797 KPIs → 45 subdimensions → 13 major dimensions (including financial; efficiency & effectiveness; patient-centredness; HCW-centredness; safety; technology & information systems). Many implementations modified the BSC design to add external and managerial perspectives. — [Amer et al. 2022, BMC Health Serv Res 22:621 (PDF)](https://bmchealthservres.biomedcentral.com/track/pdf/10.1186/s12913-022-07863-0.pdf); [PubMed 35534850](https://pubmed.ncbi.nlm.nih.gov/35534850/)
- Companion review: BSC deployment improved HCO financial performance and patient satisfaction, and to a lesser extent HCW satisfaction. Stakeholder engagement (patients, staff) in BSC design was lacking. — [PMC8758212](https://pmc.ncbi.nlm.nih.gov/articles/PMC8758212)
- NHS England's Use of Resources framework points to the Model Hospital for corporate services, procurement, estates and facilities benchmarking data. — [NHS England Use of Resources framework](https://www.england.nhs.uk/wp-content/uploads/2020/08/Use_of_Resources_assessment_framework_final.pdf)

### Inferences

#### Illustrative executive BSC (assembled from KPIs above; the structure follows Amer et al. dimensions)
| Perspective | KPIs (lead / lag) |
|---|---|
| Financial | Operating margin; days cash on hand; net days in A/R; initial denial rate; cost per case; budget variance |
| Patient / customer | Patient satisfaction / NPS; complaint resolution ≤20 WD; outpatient wait time; call abandonment |
| Internal process: clinical quality & safety | Inpatient mortality; 30-day readmission; HAI rate; falls with injury; hand hygiene compliance; incident reporting rate |
| Internal process: efficiency | Bed occupancy (≤85%); ALOS; bed turnover; theatre utilisation; discharge room turnaround; stock-out rate |
| Learning & growth / people | Staff turnover; vacancy rate; time to fill; absenteeism; training hours/FTE; engagement score |
| Technology & infrastructure | HIS uptime; data security incidents; equipment PM completion (100% high-risk); EUI; statutory compliance |

- Keep the executive BSC to about 20–25 KPIs, with department-level cascades (8–12 each, as listed in Sections 1–12), consistent with GHX's advice to focus on a smaller realistic set ([GHX](https://ghx.com/the-healthcare-hub/healthcare-supply-chain-metrics-guide)).
- Feasibility in a Mongolian hospital: Tier 1 is data already in HIS or national reporting (bed days, ALOS, discharges, insurance claims, staff headcount). Tier 2 needs simple logs (complaints register, porter/EVS request log, PM schedule, stock cards). Tier 3 needs new systems or surveys (cost per case, NPS, engagement, EUI with metering).

### Gaps
- No published BSC from a Mongolian hospital was found in this session.
- NHS Model Hospital metric definitions and current values are behind NHS login and were not accessed.
- The HFMA (hfma.org) and Mongolian ЭМХТ (hdc.gov.mn) primary documents could not be fetched due to network restrictions. Both hosts would need to be allowed to verify the MAP Keys formulas and extract Mongolian 2024 bed and ALOS data.
