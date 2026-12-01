# KPIs for Allied Health and Clinical Support Professions in Hospitals (Mongolia-oriented, 2026)

> Research note conventions
> - Facts under "Cited Findings" were verified via web search results in this session (Nov 2026). Several primary hosts (degruyterbrill.com, cshp.ca, pmc.ncbi.nlm.nih.gov) were blocked by the session network, so many findings rest on search-result summaries of those documents rather than full-text reads. Treat numeric benchmarks as "check against the original before formal adoption".
> - KPI lists under "Inferences" are proposed KPI sets for each role. Items marked **[S]** are backed by a cited finding in the same section; items marked **[BK]** are standard definitions from background knowledge NOT verified in this session (the writer should label them as such or verify); items marked **[P]** are proposals for Mongolian feasibility with no published benchmark found.
> - Type codes: S = structure, P = process, O = outcome, E = efficiency/productivity, Q = quality/safety.

## 1. Pharmacy — clinical pharmacist & dispensary pharmacist (эм зүйч)

### Takeaway
The most mature, outcome-linked hospital pharmacy KPI set is the Canadian consensus clinical pharmacy KPIs (cpKPIs: medication reconciliation on admission/discharge, drug-therapy-problem resolution, etc.); Australia has published multi-hospital benchmarks (BPMH within 24 h ≈70%, discharge reconciliation ≈88%). For antimicrobial stewardship the preferred use metric is DOT per 1000 patient-days (CDC/IDSA), with DDD/1000 patient-days as the WHO-compatible alternative when only dispensing data exist (the likely situation in Mongolia).

### Cited Findings
- A modified Delphi panel of hospital pharmacists in Canada agreed on 8 consensus clinical pharmacy KPIs (cpKPIs), including admission medication reconciliation with best-possible medication history (BPMH), discharge medication reconciliation, and resolution of drug therapy problems — [PubMed 25780250](https://pubmed.ncbi.nlm.nih.gov/25780250/); quick reference guide: [CSHP cpKPI Quick Reference Guide 2017](https://www.cshp.ca/common/Uploaded%20files/PDFs/CSPH-Can-Concensus-cpKPI-QuickReferenceGuide_June_2017.pdf)
- cpKPIs were selected (unlike workload counts) for their proven association with positive patient outcomes; reconciliation KPIs are expressed as the proportion of patients with documented reconciliation where pharmacist resolved identified discrepancies — [CJHP: Measurement of cpKPIs](https://cjhp-online.ca/index.php/cjhp/article/download/1543/2331?inline=1); [PubMed 25780250](https://pubmed.ncbi.nlm.nih.gov/25780250/)
- Canadian national cpKPI registry (25 acute care hospitals, 2018 data, published 2025) reported discharge medication reconciliation in only ~15% of patients — [CJHP 2025](https://www.cjhp-online.ca/index.php/cjhp/article/download/3819/5759/36187)
- Australian benchmarking across five Queensland hospitals (11,215 inpatient encounters, 2024): BPMH within 24 h of admission 69.5%; discharge medication reconciliation 88.2% — [Benchmarking hospital clinical pharmacy practice using standardised KPIs (PMC11650437)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11650437/)
- CDC, IDSA and other organizations identify antimicrobial days of therapy per 1000 patient-days (DOT/1000 PD), based on medication administration data, as the preferred antimicrobial use metric — [OFID: Internally developed AU benchmarking](https://academic.oup.com/ofid/article/3/suppl_1/975/2637210); [IDSA/SHEA ASP guideline](https://academic.oup.com/cid/article/62/10/e51/2462846)
- One US health system benchmarked against a literature reference of 839 DOT/1000 PD; its 9-facility mean was 704 (±187), range 368–962 DOT/1000 PD (single-system data, not a national norm) — [OFID](https://academic.oup.com/ofid/article/3/suppl_1/975/2637210)
- DDD and DOT are both used to measure adult antimicrobial use in tertiary hospitals and give different values; DOT is normalised per 1000 patient-days for comparison across hospitals — [PMC4090828: DDD and DOT in tertiary hospital](https://pmc.ncbi.nlm.nih.gov/articles/PMC4090828/)
- Example ASP metric menus (process, use, outcome) are published by Public Health Ontario — [PHO ASP Metrics Examples](https://www.publichealthontario.ca/-/media/documents/A/2017/asp-metrics-examples.pdf)
- A Korean standardized antimicrobial administration ratio (observed/expected DOT per 1000 PD; hospital medians ~1.0) was published in 2026 as a benchmarking tool, analogous to NHSN SAAR — [ARIC 2026](https://link.springer.com/article/10.1186/s13756-026-01795-8)

### Inferences
Proposed KPI set (clinical pharmacist + dispensary):

| # | KPI | Definition / formula | Type | Benchmark / target | Basis |
|---|---|---|---|---|---|
| 1 | BPMH / admission medication reconciliation within 24 h | Patients with documented BPMH + reconciliation within 24 h of admission ÷ eligible admissions ×100 | P | Australian benchmark 69.5% | [S] PMC11650437 |
| 2 | Discharge medication reconciliation | Discharged patients with pharmacist discharge reconciliation ÷ discharges ×100 | P | Australian 88.2%; Canada 15% (shows wide range) | [S] |
| 3 | Drug therapy problems (DTP) resolved | DTPs resolved/accepted ÷ DTPs identified ×100; also interventions per 100 patient-days | P/O | No universal target; track trend | [S] cpKPI |
| 4 | Pharmacist intervention acceptance rate | Interventions accepted by prescriber ÷ interventions made ×100 | P | Commonly reported >80% in literature (not verified this session) | [BK] |
| 5 | Medication error rate (reported) | Reported medication errors ÷ 1000 patient-days (or per 1000 orders dispensed), stratified by stage and harm (NCC MERP category) | Q | No universal target; rising reporting with falling harm = good | [BK] |
| 6 | Dispensing error rate | Dispensing errors detected (internal check + ward) ÷ items dispensed ×10,000 | Q | — | [BK] |
| 7 | Antimicrobial use | DOT/1000 PD (if eMAR/HIS) or DDD/1000 PD (WHO ATC/DDD, from dispensing) | O/E | Ref 839 DOT/1000 PD (one US reference); internal trend + AWaRe "Access" share | [S] OFID; AWaRe [BK] |
| 8 | WHO AWaRe Access-group share | Access antibiotic DDD ÷ total antibiotic DDD ×100 | P | WHO global target ≥60% Access (not verified this session) | [BK] |
| 9 | Stock-out rate of essential medicines | Days (or items) out of stock for tracer essential medicine list ÷ total item-days ×100 | S/E | 0% for tracer list; [P] | [P] |
| 10 | Expired drug wastage | Value of expired/wasted medicines ÷ total medicine purchase value ×100 | E | Lower is better; [P] internal target e.g. <1% | [P] |
| 11 | Dispensing turnaround time (inpatient STAT / discharge) | Median minutes from order verification to issue; % STAT within 30 min | E | Internal target [P] | [P] |
| 12 | Inventory accuracy | Items with physical count = system count ÷ items counted ×100 | E | ≥95% [P] | [P] |

- In Mongolia, DOT requires patient-level administration records; most hospitals can more readily compute DDD/1000 PD from pharmacy dispensing data + bed-days from the hospital statistics form, so DDD is the more feasible first step.

### Gaps
- Could not retrieve an ASHP-specific published KPI list or numeric benchmark (search returned only Canadian/Australian sources).
- Full CSHP cpKPI quick reference (exact numerator/denominator text) could not be fetched (host blocked).
- No Mongolian-specific pharmacy KPI benchmark found.
- NHSN SAAR methodology details not retrieved.

## 2. Medical laboratory (лаборант) — pre-, intra- and post-analytical KPIs, ISO 15189, IFCC MQI

### Takeaway
The IFCC WG-LEPS Model of Quality Indicators (MQI), launched in 2008 to align with ISO 15189, is the international reference: ~26–27 QIs with 53 measurements, benchmarked as an EQA-like program with quality specifications at 25th/50th/75th percentiles and sigma; a 2025 IFCC recommendation defines an "essential" panel. Laboratories typically compare themselves against the 50th percentile ("desirable") level.

### Cited Findings
- IFCC WG-LEPS started the MQI project in 2008 to define harmonized QIs complying with ISO 15189:2012; it runs as an external quality assurance program with centralized data processing and confidential per-participant reports — [CCLM 2016-0929](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2016-0929/html); [unipd PDF](https://www.research.unipd.it/retrieve/e14fb26f-9acc-3de1-e053-1705fe0ac030/10.1515_cclm-2016-0929%281%29.pdf)
- Size of the MQI is reported inconsistently: 26 QIs / 53 measurements in one source, 27 QIs / 53 measurements (2016 version) in another — [CCLM 2017-0964](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2017-0964/html); [CCLM 2016-0929](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2016-0929/html)
- Quality specifications for priority-1 QIs are based on 25th, 50th and 75th percentiles of participant results and sigma values from the latest data year; 75th percentile represents the worst performance — [CCLM 2017-0964](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2017-0964/html)
- A WG-LEPS consensus identified a panel of 6 essential QIs; a later (2025) IFCC WG-LEPS paper recommends global adoption of an Essential Quality Indicators Panel — [CCLM 2022-1143](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2022-1143); [ResearchGate: IFCC WG-LEPS Essential QI Panel recommendations](https://www.researchgate.net/publication/397746318_Recommendations_from_the_IFCC_Working_Group_on_Laboratory_Errors_and_Patient_Safety_for_the_Global_Adoption_of_an_Essential_Quality_Indicators_Panel_in_Laboratory_Medicine); [CCLM 2025-1462](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2025-1462/html)
- The IFCC recommendation defines haemolysis using a free haemoglobin cut-off of 0.50 g/L (by automated haemolysis index and by visual inspection) — [ResearchGate: IFCC Essential QI Panel](https://www.researchgate.net/publication/397746318_Recommendations_from_the_IFCC_Working_Group_on_Laboratory_Errors_and_Patient_Safety_for_the_Global_Adoption_of_an_Essential_Quality_Indicators_Panel_in_Laboratory_Medicine)
- A 25-month audit classified haemolysis rejection of 0.508% as within the IFCC "desirable" band of 0.060–0.670% (4.07 sigma) — [J Clin Med (MDPI) 2026, 15(19):7663](https://www.mdpi.com/2077-0383/15/19/7663)
- Another biochemistry lab measured haemolysed specimens at 0.968% (3.97 sigma), classed "High" against the IFCC registry — [Diagnostics 16(15):2357](https://doi.org/10.3390/diagnostics16152357)
- Laboratories benchmark against IFCC WG-LEPS 50th-percentile ("desired") specifications (2018 IFCC data), including the share of inpatient and outpatient critical values notified after the agreed time limit — [PMC9344872](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9344872/)
- Spanish SEQC-ML runs an external pre-analytical QA programme evaluating 18 QIs — [Adv Lab Med (almed-2021-0097)](https://www.degruyterbrill.com/document/doi/10.1515/almed-2021-0097/html?lang=en)
- Specimen rejection is discussed as a patient-safety necessity — [Biochemia Medica 2015;25(3)](https://www.biochemia-medica.com/en/journal/25/3/10.11613/BM.2015.037)
- Full MQI indicator list and current data are maintained at the project website www.ifcc-mqi.com — [CCLM 2016-0929](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2016-0929/html)

### Inferences
Proposed KPI set (MQI-aligned; codes such as Pre-x/Intra-x/Post-x follow IFCC MQI naming in spirit — exact code numbers should be checked on ifcc-mqi.com):

| # | Phase | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|---|
| 1 | Pre | Patient/sample misidentification | Misidentified requests or samples ÷ total requests (or samples) ×100 | Q | IFCC percentile specs [S-concept] |
| 2 | Pre | Haemolysed samples (clinical chemistry) | Samples with free Hb ≥0.50 g/L ÷ chemistry samples ×100 | Q | IFCC desirable 0.060–0.670% [S] |
| 3 | Pre | Clotted samples (haematology/coag) | Clotted ÷ anticoagulated samples ×100 | Q | IFCC percentile specs |
| 4 | Pre | Insufficient sample volume | Insufficient ÷ total samples ×100 | Q | IFCC percentile specs |
| 5 | Pre | Unlabelled / wrong container / transport-damaged | Each ÷ total samples ×100 | Q | IFCC percentile specs |
| 6 | Pre | Overall specimen rejection rate | Rejected ÷ received ×100, Pareto by cause | Q | Trend; sigma ≥4 desirable [S-ex] |
| 7 | Intra | IQC failure / rule violations | Runs with Westgard rule rejection ÷ total QC runs ×100 | Q | [BK] |
| 8 | Intra | EQA/PT unacceptable results | Unacceptable EQA results ÷ total EQA results ×100 (per scheme) | Q | Target 0%; investigate every failure (ISO 15189 requirement) [BK] |
| 9 | Intra | Analytical sigma per analyte | (TEa − |bias|) ÷ CV | Q | ≥4 sigma acceptable, ≥6 world-class [BK] |
| 10 | Post | STAT TAT compliance (e.g. K+, troponin) | % STAT results reported within agreed time (e.g. receipt-to-result ≤60 min); report 90th percentile | E/Q | IFCC MQI uses 90th percentile TAT [BK] |
| 11 | Post | Critical value notification timeliness | Critical values notified after agreed time limit ÷ total critical values ×100 (inpatient and outpatient separately) | Q | IFCC 50th percentile spec [S] |
| 12 | Post | Corrected (amended) reports | Reports corrected after release ÷ total reports ×100 | Q | IFCC percentile specs |

- For Mongolia, LIS (laboratory information system) timestamps are needed for TAT and critical value KPIs; pre-analytical rejection logs can be kept manually in Excel and are the most feasible starting point. Joining the IFCC MQI program (free, confidential) would provide international comparison.

### Gaps
- Exact current numeric percentile specs (25th/50th/75th) for each IFCC QI could not be retrieved (degruyterbrill and PMC hosts blocked). The writer should cite ifcc-mqi.com for values.
- CAP Q-Probes laboratory benchmarks (e.g. specimen rejection, critical value call times) not retrieved.
- ISO 15189:2022 clause text on QIs not retrieved this session.

## 3. Blood bank / transfusion

### Takeaway
Classic blood-utilization QIs come from CAP Q-Probes (12.3 million RBC units, 1,639 hospitals): crossmatch-to-transfusion (C:T) ratio, wastage and expiry. A C:T ratio < 2.0 is the widely cited standard; top-decile hospitals had negligible wastage, bottom-decile wastage ≥0.7%.

### Cited Findings
- CAP Q-Probes: three studies of 12,288,404 RBC units in 1,639 hospitals defined quality indicators of blood utilization — [Arch Pathol Lab Med 2002;126(2):150](https://aplm.kglmeridian.com/view/journals/arpa/126/2/article-p150.xml); [Free Online Library copy](https://www.thefreelibrary.com/Quality+indicators+of+blood+utilization:+three+College+of+American...-a083551780)
- Top-performing 10% of participants had C:T ratios well below 2.0 and negligible RBC wastage and expiration; C:T fell from 2.46 to 1.99 over three years; bottom-performing 10% had RBC wastage ≥0.7% — [Arch Pathol Lab Med 2002](https://aplm.kglmeridian.com/view/journals/arpa/126/2/article-p150.xml)
- C:T ratio = units crossmatched ÷ units transfused; international standard <2 cited in a Saudi university hospital study (its 1996–2000 average was 2.96) — [PLOS ONE 2022 e0267449](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0267449)
- 2024 audit: overall C:T ratio 2.33; >2 interpreted as over-ordering — [Cureus 2024 RBC audit](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11485631/)
- Wastage varies widely: one Lahore study of tertiary hospitals reported 38.9% overall wastage — [PMC7282363](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7282363/)
- BEST Collaborative surveyed monitoring and feedback practices in transfusion medicine — [PMC13674114](https://pmc.ncbi.nlm.nih.gov/articles/PMC13674114)
- Blood utilization QIs in a tertiary hospital (India) — [Global J Transfus Med 2020](https://journals.lww.com/gjtm/fulltext/2020/05020/blood_utilization_quality_indicators_in_a_tertiary.20.aspx)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | C:T ratio | RBC units crossmatched ÷ units transfused | E | <2.0 [S] |
| 2 | Transfusion probability (T%) | Patients transfused ÷ patients crossmatched ×100 | E | ≥30% often cited [BK] |
| 3 | Transfusion index (Ti) | Units transfused ÷ patients crossmatched | E | ≥0.5 [BK] |
| 4 | RBC wastage/expiry rate | Units discarded (expired/broken/out of temperature) ÷ units issued or received ×100 | E | Bottom decile ≥0.7% (Q-Probes) [S] |
| 5 | Platelet/plasma wastage | Same formula per component | E | [P] |
| 6 | Transfusion reactions reported | Reactions ÷ 1000 units transfused, by severity | Q | Reporting completeness >0 (under-reporting likely) [BK] |
| 7 | Wrong blood in tube (WBIT) / ABO mismatched transfusion | Count; target 0 never-events | Q | 0 [BK] |
| 8 | Emergency release TAT | Minutes request→issue for O-neg/uncrossmatched units | E | [P] e.g. ≤15 min |
| 9 | Crossmatch TAT (routine/urgent) | % within agreed time | E | [P] |
| 10 | Transfusion appropriateness | Transfusions meeting hospital guideline (e.g. Hb thresholds) ÷ audited transfusions ×100 | P | [P] |
| 11 | Bedside documentation completeness | Transfusions with complete pre-transfusion check + vital signs ÷ audited ×100 | P | [P] |

### Gaps
- No current AABB numeric benchmark found; Q-Probes data are ~2002 and may not reflect current practice.
- Mongolia's National Transfusion Center (ЦСҮТ) indicators not searched.

## 4. Radiographer / imaging technologist

### Takeaway
Reject (repeat) rate is the best-documented radiographer KPI: AAPM Report 151 targets ~8% for adult digital radiography (investigate >10% or <5%), pediatric 5% target (7% upper); AAPM TG-305 (2023) standardizes vendor-neutral reject analysis. Positioning errors dominate rejects.

### Cited Findings
- AAPM Report 151 suggests a target reject rate of 8% for adult general DR, 10% upper threshold and 5% lower threshold for investigation; pediatric target 5% with 7% upper threshold; CRCPD suggests 5–7% — [CPD Medical Imaging (PMC10258636)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10258636/); [ITN: Achieving optimum reject rate in DR](https://www.itnonline.com/article/achieving-optimum-reject-rate-digital-radiography)
- 10% is the recommended threshold for further investigation and corrective action — [ITN 2019](https://www.itnonline.com/article/achieving-optimum-reject-rate-digital-radiography)
- Many practices find the benchmark challenging — [AAPM 2019 abstract](https://w3.aapm.org/meetings/2019AM/programInfo/programAbs.php?aid=43699)
- Australian ED audit (~90,000 DR images): average reject rate 9%; main reasons positioning error (49%) and anatomy cut-off (21%) — [PMC7063252](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7063252/)
- AAPM TG-305 (2023) recommends standard data elements and dataflow for vendor-neutral reject analysis — [PMC10161059](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10161059/)
- Note: secondary summaries were used for TG-151 thresholds; the original AAPM report should be checked — [AAPM report page](https://aapm.org/pubs/reports/detail.asp?docid=268)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | Reject/repeat rate (DR/CR) | Rejected images ÷ total acquired images ×100, by radiographer, room, body part, reason | Q | Adult 8% target, investigate >10% or <5%; paediatric 5% [S] |
| 2 | Reject reason distribution | % positioning, cut-off, motion, exposure | Q | Positioning ~49% typical [S] |
| 3 | Patient dose vs DRL | % exams with dose (DAP, CTDIvol, DLP) above local/national diagnostic reference level | Q | 0 above DRL without justification [BK] |
| 4 | Exposure index deviation (DI) | % images with deviation index outside ±1 (or vendor range) | Q | [BK] |
| 5 | Report TAT (ED/inpatient/outpatient) | Median and 90th percentile time from exam completion to final report | E | [P] e.g. ED CT ≤1 h |
| 6 | Exam wait time (outpatient CT/MRI) | Days from request to exam | E | [P] |
| 7 | Equipment uptime | (Scheduled hours − downtime hours) ÷ scheduled hours ×100 | S/E | Service-contract targets commonly ≥95% [BK] |
| 8 | Throughput per modality | Exams per scanner-hour or per radiographer shift | E | [P] |
| 9 | Contrast reaction / extravasation rate | Events ÷ contrast exams ×1000 | Q | [BK] |
| 10 | Correct patient/correct side verification | Wrong-patient/wrong-site exams (never event) | Q | 0 [BK] |
| 11 | QA test compliance | Scheduled QC tests (daily/weekly/annual) completed ÷ scheduled ×100 | P | 100% [P] |

### Gaps
- ACR-specific KPI documents (e.g. report TAT targets, dose index registry benchmarks) were not retrieved this session.
- No numeric equipment uptime benchmark from a primary source found.
- Mongolian national DRLs not searched.

## 5. Physiotherapy / rehabilitation (incl. occupational & speech therapy)

### Takeaway
Rehab KPIs centre on functional gain (FIM or Barthel), efficiency (gain per day of stay), achievement of rehabilitation potential, therapy dose/intensity, and timeliness of first therapy. Barthel is simpler (motor only) and more feasible for Mongolia; FIM adds cognition but needs credentialing. No standard numeric "time to first therapy" benchmark was found.

### Cited Findings
- Rehabilitation efficiency = Barthel gain ÷ days of rehab stay (from rehab commencement, not stroke onset); achievement of rehabilitation potential = Barthel gain ÷ (100 − admission Barthel) — [Stroke 1990;21(2):241](https://www.ahajournals.org/doi/pdf/10.1161/01.str.21.2.241)
- Barthel Index assesses motor functioning only and is used mostly by nursing/medical staff; FIM assesses motor and cognitive functioning and is used by rehab staff — [Comparison of Barthel and FIM in stroke rehabilitation](https://www.researchgate.net/publication/7841731_A_comparison_of_the_Barthel_Index_and_the_Functional_Independence_Measure_as_outcome_measures_in_stroke_rehabilitation_Patterns_of_disability_scale_usage_in_clinical_trials)
- FIM (18 items, motor + cognitive) is documented in the Shirley Ryan AbilityLab Rehabilitation Measures database — [SRALab FIM](https://www.sralab.org/rehabilitation-measures/functional-independence-measure)
- A cohort of 748 stroke inpatients studied FIM efficiency, admission/discharge FIM and discharge disposition — [FIM scores, FIM efficiency and discharge disposition](https://www.researchgate.net/publication/7350638_FIM_Scores_FIM_Efficiency_and_Discharge_Disposition_Following_Inpatient_Stroke_Rehabilitation)
- FIM gain correlated significantly with length of stay and total OT and PT time in hours — [Inpatient rehabilitation following stroke: amount of therapy](https://www.researchgate.net/publication/224823477_Inpatient_rehabilitation_following_stroke_Amount_of_therapy_received_and_associations_with_functional_recovery)
- "Early rehabilitation" defined as within first two weeks after stroke; in an Italian multicentre cohort, most patients began rehab 7–19 days after the event — [CogniReMo, Healthcare 2025;13(3):316](https://www.mdpi.com/2227-9032/13/3/316)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | Functional gain (Barthel or FIM) | Discharge score − admission score (mean per diagnosis group) | O | [S] definition; no universal target |
| 2 | Rehabilitation efficiency | Barthel (or FIM) gain ÷ rehab LOS days | O/E | [S] |
| 3 | Achievement of rehab potential | Gain ÷ (max score − admission score) ×100 | O | [S] |
| 4 | Time to first therapy assessment | Hours from referral (or admission) to first PT/OT/SLT assessment; % within 24–48 h | P | [P]; early rehab = within 2 weeks of stroke [S] |
| 5 | Therapy intensity | Therapy minutes per patient per day (PT/OT/SLT separately) | P | [P] |
| 6 | Sessions per therapist per day (productivity) | Direct patient sessions ÷ therapist FTE-days | E | [P] |
| 7 | Dysphagia screen before oral intake (SLT, stroke) | Stroke patients screened before first oral intake ÷ stroke admissions ×100 | P | Common stroke-audit measure [BK] |
| 8 | Discharge to home/community | Rehab patients discharged home ÷ rehab discharges ×100 | O | [S] (discharge disposition used as outcome) |
| 9 | Falls during rehab stay | Falls ÷ 1000 rehab patient-days | Q | [BK] |
| 10 | Goal attainment | Patients achieving ≥1 documented SMART goal ÷ discharges ×100 (or GAS) | O | [P] |
| 11 | Missed/cancelled sessions | Sessions not delivered ÷ sessions scheduled ×100, by reason | E | [P] |

### Gaps
- No APTA or national stroke-audit (e.g. UK SSNAP) primary source retrieved for time-to-therapy targets or minutes-per-day benchmarks.
- No occupational- or speech-therapy-specific published benchmark found beyond general rehab measures.

## 6. Dietitian / clinical nutrition

### Takeaway
The core nutrition KPIs are malnutrition screening within 24 h of admission (Joint Commission expectation; CMS malnutrition eCQM), dietitian assessment of at-risk patients, documented malnutrition diagnosis and nutrition care plan. The Malnutrition Quality Improvement Initiative (MQii) specification manual defines these measures.

### Cited Findings
- The Joint Commission requires nutrition screening within 24 hours of hospital admission; the CMS malnutrition eCQM set includes a screening-within-24-hours measure — [MQii Malnutrition Measures Specification Manual v2 (2021)](https://malnutritionquality.org/wp-content/uploads/Malnutrition-Measures-Specification-Manual_v2_03252021.pdf)
- An 11-year multi-site hospital analysis examined the impact of introducing a clinical nutrition service on the prevalence of malnutrition diagnosis at discharge — [PMC12525654](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12525654/)
- Validated hospital screening tools include new instruments such as the Graz Malnutrition Screening (GMS) — [PMC4762240](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4762240/)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | Malnutrition screening within 24 h | Admissions screened (e.g. NRS-2002/MUST) within 24 h ÷ eligible admissions ×100 | P | Required within 24 h [S] |
| 2 | Nutrition assessment for at-risk patients | At-risk patients with dietitian assessment within 24–48 h ÷ at-risk patients ×100 | P | MQii measure [S-concept] |
| 3 | Malnutrition diagnosis documented | Assessed-malnourished patients with documented diagnosis (e.g. GLIM) ÷ malnourished ×100 | P | [S-concept] |
| 4 | Nutrition care plan documented | Malnourished patients with care plan ÷ malnourished ×100 | P | MQii [S-concept] |
| 5 | Malnutrition prevalence coded at discharge | Discharges with malnutrition code ÷ discharges ×100 | O | Rises with service introduction [S] |
| 6 | Weight change during stay | % patients losing >5% body weight during LOS | O | [P] |
| 7 | Enteral nutrition started within 24–48 h in ICU | ICU patients on EN within 48 h ÷ eligible ×100 | P | ESPEN/ASPEN recommend early EN [BK] |
| 8 | Therapeutic diet accuracy (food service) | Trays matching diet order ÷ trays audited ×100 | Q | [P] |
| 9 | Plate waste | % food served not eaten (audit) | E/O | [P] |
| 10 | Dietitian referrals seen within target | Referrals seen within 24 h ÷ referrals ×100 | E | [P] |

### Gaps
- MQii manual content was not fully read; exact numerators/denominators should be confirmed. No ESPEN quality indicator document retrieved.

## 7. Infection prevention & control (IPC) officer

### Takeaway
IPC KPIs combine structural WHO core-component indicators (IPC programme, minimum requirements, IPCAF), process indicators (hand hygiene compliance with feedback — named by WHO as a key national performance indicator), and outcome indicators (HAI rates; in the US the NHSN SIR = observed/predicted infections for CLABSI, CAUTI, SSI, C. difficile).

### Cited Findings
- WHO published minimum requirements for IPC programmes (2019) at national and facility level; Core Component 6 is monitoring, evaluation and feedback — [WHO Executive Summary of Minimum Requirements](https://extranet.who.int/emt/sites/default/files/training/Executive%20Summary%20of%20WHO%20Minimum%20Requirements%20in%20IPC%20Programmes.pdf); [WHO core components guidelines](https://depts.washington.edu/edgh/app-ipc/web/project-resources/Core_components_guidelines.pdf)
- WHO guidance: hand hygiene monitoring with feedback should be considered a key performance indicator at national level — [WHO core components guidelines](https://depts.washington.edu/edgh/app-ipc/web/project-resources/Core_components_guidelines.pdf); [PMC5223492](https://pmc.ncbi.nlm.nih.gov/articles/PMC5223492)
- Hand hygiene materials must be available at point of care; front-line clinical staff and cleaners must receive IPC training at hire and annually — [WHO minimum requirements (9789240025882)](https://www.rsu.lv/sites/default/files/book_download/9789240025882-eng.pdf); [WHO IPC primary care 2021](https://previras-br.ee.usp.br/wp-content/uploads/2021/10/WHO-IPC_primarycare_2021.pdf)
- WHO IHR benchmark for IPC suggests a target of 75% of facilities achieving WHO IPC minimum requirements, with assessments repeated annually — [WHO IHR Benchmark 15 IPC](https://ihrbenchmark.who.int/document/15-infection-prevention-and-control)
- WHO global action plan/monitoring framework on IPC was before the WHO Executive Board (EB154) — [WHO EB154/8 Add.1](https://apps.who.int/gb/ebwha/pdf_files/EB154/B154_8Add1-en.pdf)
- NHSN SIR = observed HAIs ÷ predicted HAIs (predicted from risk-adjusted regression on national baseline, currently 2022 rebaseline); SIR >1 more infections than predicted; calculated only when predicted ≥1; computed for CLABSI, MBI-LCBI, CAUTI, SSI, C. difficile — [NHSN SIR Guide (2022 rebaseline)](https://www.cdc.gov/nhsn/2022rebaseline/sir-guide.pdf); [NHSN Patient Safety Component Manual](https://www.cdc.gov/nhsn/pdfs/pscmanual/pscmanual_current.pdf)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | Hand hygiene compliance (WHO 5 Moments direct observation) | Hand hygiene actions performed ÷ opportunities observed ×100, by unit and profession | P | KPI with feedback [S]; ≥200 opportunities per unit per period is WHO sampling guidance [BK] |
| 2 | Alcohol hand rub consumption | Litres ABHR ÷ 1000 patient-days | P | WHO HHSAF reference ~20 L/1000 PD [BK] |
| 3 | WHO IPCAF / HHSAF score | Facility score (0–800 / 0–500) annually | S | "Advanced" level ≥601 IPCAF [BK]; 75% facilities meeting minimum requirements (national) [S] |
| 4 | CLABSI rate / SIR | CLABSI ÷ 1000 central-line days; SIR = O/P | O | SIR <1 [S] |
| 5 | CAUTI rate / SIR | CAUTI ÷ 1000 catheter-days | O | SIR <1 [S] |
| 6 | VAP/VAE rate | VAE ÷ 1000 ventilator-days | O | [BK] |
| 7 | SSI rate (by procedure, e.g. caesarean, hip) | SSI within 30/90 days ÷ procedures ×100 | O | SIR <1 [S] |
| 8 | Hospital-onset C. difficile / MDRO (MRSA, CRE) incidence | Cases ÷ 10,000 patient-days | O | [S-SIR for CDI] |
| 9 | Surveillance coverage | Units/procedures under active HAI surveillance ÷ high-risk units/procedures ×100 | S | [P] |
| 10 | Staff IPC training completion | Staff trained at hire + annually ÷ staff ×100 | S/P | 100% [S requirement] |
| 11 | Staff vaccination (HBV, influenza) | Vaccinated staff ÷ eligible staff ×100 | P | [P] |
| 12 | Needlestick/sharps injuries | Injuries ÷ 100 FTE per year | Q | [BK] |
| 13 | Environmental cleaning audit | Fluorescent-marker/ATP audit pass rate | P | [P] |

- For Mongolia, device-associated rates (per 1000 device-days) are more feasible than SIRs, because SIRs require NHSN national baseline risk models that Mongolia does not have.

### Gaps
- WHO hand hygiene observation tool text and numeric compliance thresholds not retrieved directly.
- No Mongolian HAI surveillance benchmark found (MoH Order on HAI surveillance not searched).

## 8. Sterilization / CSSD technician

### Takeaway
CSSD KPIs are not standardized internationally; common practitioner sets track biological indicator (BI) results, sterilization cycle failures with root cause, recalls, set completeness/errors, on-time delivery, and re-sterilization due to packaging/storage failures. The BI is regarded as the most sensitive tool for demonstrating microbial kill.

### Cited Findings
- The biological indicator is the most sensitive and reliable tool for demonstrating microbial kill on devices — [HPN CE (Solventum), Aug 2026](https://educationhub.hpnonline.com/wp-content/uploads/2026/08/2608_09HPN_CE_solventum.pdf)
- Vendor guidance: BI testing in a process challenge device weekly, preferably daily, and with every load containing implants — [3M India: Best practices of medical device reprocessing](https://www.3mindia.in/3M/en_IN/medical-device-reprocessing/knowledge-centre/)
- CSSD QI document suggests tracking number of sterilization failures with cause (equipment, settings, human), re-sterilization due to improper storage, and non-compliant sterilization instances — [Scribd: CSSD quality indicator](https://www.scribd.com/document/862893035/CSSD-quality-indicator) (non-peer-reviewed)
- When a failure cause cannot be identified immediately, reprocess the load and recall items back to the last load with negative BI — [SlideShare: CSSD performance quality analysis](https://www.slideshare.net/slideshow/cssd-ppt/250618099) (non-peer-reviewed)
- HFMEA applied to pressure steam sterilization in a CSSD reduced sterilization defects (pre-post study) — [Risk Manag Healthc Policy vol 18 (Dovepress)](https://www.dovepress.com/improving-pressure-steam-sterilization-quality-through-healthcare-fail-peer-reviewed-fulltext-article-RMHP)
- On-time, complete delivery of instrument sets is a distinct performance dimension from processing quality (July 2026) — [Infection Control Today, 20 Jul 2026](https://www.infectioncontroltoday.com/view/beyond-sterility-why-coordination-is-becoming-new-measure-sterile-processing-performance)
- Overview of quality measurement in CS/SPD — [HPN: The quest for quality in the CS/SPD](https://hpnonline.com/sterile-processing/article/13001517/the-quest-for-quality-in-the-csspd)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | BI positive rate | Positive BIs ÷ BIs tested ×100 | Q | 0% (each positive = investigation + recall) [S] |
| 2 | BI testing compliance | Sterilizer-days (or implant loads) with BI ÷ required ×100 | P | Weekly min., daily preferred, every implant load [S] |
| 3 | Bowie-Dick test pass rate | Passed ÷ performed (daily, prevacuum sterilizers) | Q | 100% [BK] |
| 4 | Sterilization cycle failure rate | Failed/aborted cycles ÷ total cycles ×100, by cause | Q | [S] |
| 5 | Chemical indicator failure / wet pack rate | Failed CI or wet packs ÷ packs processed ×100 | Q | [S-concept] |
| 6 | Load recalls | Number of recalls; % recalled items retrieved | Q | [S] |
| 7 | Instrument set error rate | Sets with missing/wrong/damaged/dirty instruments reported by OR ÷ sets delivered ×100 | Q | [S-concept]; [P] target <1% |
| 8 | On-time set delivery | Sets delivered by scheduled time ÷ sets required ×100 | E | [S] |
| 9 | Re-sterilization due to packaging/storage failure | Re-processed packs ÷ packs issued ×100 | E/Q | [S] |
| 10 | Cleaning verification (ATP/protein test) pass rate | Passed ÷ tested ×100 | Q | [BK] |
| 11 | Turnaround time | Hours from receipt of used set to sterile set available | E | [P] |
| 12 | Washer-disinfector/sterilizer uptime | Available hours ÷ scheduled hours ×100 | S | [P] |

### Gaps
- No AAMI ST79 / ISO 17665 primary text retrieved; no peer-reviewed numeric benchmark for set error rate or delivery timeliness found.

## 9. Medical social worker / psychologist

### Takeaway
No authoritative published KPI set with benchmarks was retrieved in this session; KPIs below are proposals.

### Cited Findings
- (None retrieved in this session.)

### Inferences
Proposed [P] KPIs: (1) psychosocial screening/referral response within 24 h (% referrals seen within target); (2) depression/anxiety screening coverage in target groups (PHQ-9/GAD-7 completed ÷ eligible); (3) mean change in PHQ-9/GAD-7 among treated patients (O); (4) suicide-risk screening completion in ED/psychiatry (P); (5) discharge-planning assessment completed for complex patients (P); (6) delayed discharges due to social causes (bed-days lost per month) (E); (7) % patients linked to social benefits/community services after referral (O); (8) domestic violence/child protection cases identified and reported per protocol (P); (9) caseload per FTE and contacts per day (E); (10) patient/family satisfaction with psychosocial service (O).

### Gaps
- No NASW, APA or WHO mhGAP hospital KPI document retrieved; should be verified before inclusion.

## 10. Health educator

### Takeaway
No published hospital health-educator KPI benchmarks were retrieved; proposals only.

### Cited Findings
- (None retrieved in this session.)

### Inferences
Proposed [P] KPIs: (1) % admitted patients with documented patient education (diagnosis-specific); (2) teach-back confirmation rate; (3) number of group sessions and participants per month; (4) pre/post knowledge test improvement; (5) % of diabetic/hypertensive patients completing a structured self-management programme; (6) smoking cessation counselling delivered to smokers (% of identified smokers) and 6-month quit rate; (7) breastfeeding counselling coverage in maternity; (8) health-literacy-adapted materials available for top 10 diagnoses; (9) readmissions within 30 days among educated vs non-educated patients (O).

### Gaps
- No WHO health-promoting-hospitals indicator set retrieved.

## 11. Paramedic / ambulance (EMS) staff

### Takeaway
EMS quality measurement in the US is organised around NEMSQA measures (adopted/refined by California's Core Quality Measures, based on 2023 NEMSQA specs) and AHA Mission: Lifeline: timely arrival, focused assessment, time-sensitive treatment (STEMI alert, 12-lead ECG), destination decisions, and cardiac-arrest ROSC.

### Cited Findings
- California's Core Quality Measures Project is built on 2023 NEMSQA specifications; it covers timely arrival at scene, timely focused assessment, delivery of time-sensitive prehospital treatment, and destination decisions — [California EMSA CQM Specifications CY2025](https://emsa.ca.gov/wp-content/uploads/sites/71/2026/01/CQM-Specifications-CY-2025-FINAL-1.20.26-SYS-100-25.pdf); [CQM Manual 2022–2023 data](https://emsa.ca.gov/wp-content/uploads/sites/71/2023/12/CQM-Manual-Final-SYS-100-11-2022-2023-Data_11.30.2023.pdf)
- Florida FAIR measures include prehospital STEMI alert (% of 911 STEMI patients with STEMI alert), median time from on-scene to first ECG for suspected STEMI, EMS first medical contact to PCI ≤120 min, ROSC patients with 12-lead ECG and transport to PCI-capable hospital, and on-scene-to-destination time — [Florida FAIR measures harmonized](https://www.floridahealth.gov/licensing-and-regulation/ems-system/fair-project/_documents/fair-measures-harmonized.pdf); [FAIR measures proceed to testing](https://www.floridahealth.gov/licensing-and-regulation/ems-system/fair-project/_documents/fair-measures-proceed-to-testing.pdf)
- AHA Mission: Lifeline EMS measures include on-scene time to departure ≤15 min for STEMI — [AHA ML EMS Measure Narratives](https://www.heart.org/en/-/media/Files/Professional/Quality-Improvement/Mission-Lifeline/ML-EMS-Measure-Narratives.pdf?sc_lang=en)
- Montana defines EMS QI measures per NEMSIS v3 — [Montana EMS QI measure definitions](https://www.dphhs.mt.gov/assets/publichealth/EMSTS/Data/MT_EMS_QIMeasure_definitions.pdf)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | Response time (call-to-scene) | 90th percentile minutes, urban vs rural | E | Local standard; [P] e.g. urban ≤8–15 min |
| 2 | Call-to-dispatch (activation) time | Median/90th percentile seconds | E | [P] |
| 3 | On-scene time for STEMI/stroke/trauma | % ≤15 min | P | ≤15 min (STEMI) [S] |
| 4 | 12-lead ECG within 10 min of contact for chest pain | % suspected ACS with ECG ≤10 min | P | [S-concept: median scene-to-ECG] |
| 5 | Prehospital STEMI alert | STEMI patients with hospital pre-alert ÷ STEMI patients ×100 | P | [S] |
| 6 | FMC-to-PCI ≤120 min | % STEMI to PCI-centre within 120 min | O | ≤120 min [S] |
| 7 | Stroke scale + glucose + pre-alert | % suspected stroke with documented stroke scale, glucose, pre-alert | P | NEMSQA-type [S-concept] |
| 8 | OHCA ROSC rate (sustained to ED arrival) | ROSC at ED ÷ resuscitation attempted ×100 (Utstein) | O | [S-concept]; Utstein reporting [BK] |
| 9 | Pain assessment and re-assessment in trauma | % trauma patients with pain score + reassessment | P | NEMSQA Trauma-03 [BK] |
| 10 | Patient care record completion | Complete PCRs handed over at transfer ÷ transports ×100 | P | [P] |
| 11 | Ambulance off-load (handover) time at ED | Median minutes arrival→handover | E | [P] |
| 12 | Vehicle availability/uptime | Available ambulance-hours ÷ scheduled ×100 | S | [P] |

- In Mongolia (Ulaanbaatar Emergency Center 103), dispatch-system timestamps would enable response/handover times; ECG transmission and STEMI pre-alert depend on equipment.

### Gaps
- NEMSQA measure specifications page (nemsqa.org) not directly read; numeric response-time standards were not found in primary sources.

## 12. Medical records / coding (HIM) staff

### Takeaway
Coding accuracy (record-level ≥95% inpatient is the widely quoted standard; higher for DRG assignment) and revenue-cycle metrics (DNFB days) are core; chart completion timeliness and CMI trend complete the set. With Mongolia's DRG-based payments via the Health Insurance Fund, coding accuracy and CMI are directly payment-relevant.

### Cited Findings
- Coding managers should look for 95% accuracy per record, with higher expectations for DRG coding; poor accuracy can result in failed audits — [For The Record: Keep an Eye on KPIs](https://www.fortherecordmag.com/archives/0318p12.shtml)
- Benchmarks of ≥95% inpatient, ≥93% outpatient, ≥90% ED coding accuracy are quoted by an industry blog (lower-quality source) — [MedCodex: Hospital coding KPIs 2026](https://medcodexhealth.com/blog/hospital-coding-kpis-2026-metrics-that-drive-revenue)
- DNFB days = total dollar value of discharged-not-final-billed accounts ÷ average daily revenue; it spans coding, billing edits and claim scrubbing — [HFMA: Defining revenue integrity KPIs](https://www.hfma.org/revenue-cycle/charge-capture/defining-revenue-integrity-kpis/); [For The Record](https://www.fortherecordmag.com/archives/0318p12.shtml)

### Inferences
| # | KPI | Formula | Type | Benchmark |
|---|---|---|---|---|
| 1 | Record-level coding accuracy | Audited records with all codes correct ÷ records audited ×100 | Q | ≥95% inpatient [S] |
| 2 | DRG assignment accuracy | Audited cases with correct DRG ÷ audited ×100 | Q | >95% ("higher than record-level") [S] |
| 3 | Principal diagnosis accuracy | Correct principal Dx (ICD-10) ÷ audited ×100 | Q | [P] |
| 4 | Case mix index (CMI) trend | Sum of DRG relative weights ÷ discharges | E | Trend; sudden rises require audit [BK] |
| 5 | DNFB days | DNFB value ÷ average daily revenue | E | [S] formula; target set locally |
| 6 | Coding turnaround | Days from discharge to coded | E | [P] e.g. ≤3 days |
| 7 | Chart completion / delinquency | Records not completed within X days of discharge ÷ discharges ×100 | P | [BK] Joint Commission-type rule (often 30 days) |
| 8 | Claim denial/rejection rate (Health Insurance Fund) | Rejected claims ÷ claims submitted ×100 | E | [P] |
| 9 | Query response rate (CDI) | Physician queries answered ÷ queries issued ×100 | P | [P] |
| 10 | Record retrieval time | % requests fulfilled within target | E | [P] |
| 11 | Documentation completeness audit | Records with all mandatory elements ÷ audited ×100 | Q | [P] |
| 12 | Unspecified code (".9") rate | Unspecified Dx codes ÷ total codes ×100 | Q | [P] |

### Gaps
- No AHIMA primary document retrieved; the 95% figure could not be attributed to AHIMA directly.
- Mongolian Health Insurance Fund DRG audit rules/denial statistics not searched.

## Cross-cutting gaps and notes for the writer
- Network blocks in this session prevented full-text reads of degruyterbrill.com (IFCC MQI), cshp.ca, and pmc.ncbi.nlm.nih.gov; quantitative claims attributed to those came from search-engine summaries. Recommend the writer verify exact numbers before publication.
- Roles with weakest evidence: medical social worker/psychologist, health educator, dietitian (partial), CSSD (practitioner sources only). These lists should be labelled "proposed".
- Items marked [BK] are standard definitions from general professional knowledge (e.g., WHO AWaRe ≥60% Access target, WHO hand hygiene observation, Bowie-Dick daily test, transfusion T% and Ti thresholds, NCC MERP) that were not verified in this session.
- No Mongolian national (Эрүүл мэндийн яам / ЭМХТ) KPI documents for these professions were searched in this task.
