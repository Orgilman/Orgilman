# Hospital Staff Rostering, Workload-Based Staffing and Time & Attendance: Integration with Payroll and KPIs (for a Mongolian hospital time system)

Research date: 2026-12-01. Method note: in this session, direct fetching was blocked for england.nhs.uk and pwc.com (DNS not allowed) and nice.org.uk (HTTP 403). Many findings therefore come from search-engine summaries and are labelled **[search excerpt]**. Treat them as needing verification against the primary PDF before quoting exact numbers. Findings labelled **[fetched]** were read from the full page.

---

## 1. E-rostering standards (NHS England Levels of Attainment, Carter review, rostering KPIs, self-rostering)

### Takeaway
NHS England measures e-rostering maturity on five "Levels of Attainment" (0–4), each backed by "meaningful use standards". The Carter review (2016) pushed every trust onto e-rostering and made Care Hours Per Patient Day (CHPPD) the main deployment metric. The core rostering KPIs are approval lead time (6 weeks nationally; some trusts now use 12), net/unused hours (target under 13 h variance per WTE), headroom use against budget, and bank/agency use. Self-rostering is linked to better satisfaction and retention, but also to less equitable shift distribution and more overtime.

### Cited Findings
**Levels of attainment / meaningful use standards**
- NHS England sets five levels of attainment for e-rostering, from Level 0 (no attainment) to Level 4 (organisational e-rostering). Each level is underpinned by "meaningful use standards" that describe the processes and systems a trust needs to reach that level. **[search excerpt]** — [NHS England, E-rostering meaningful use standards (2020)](https://www.england.nhs.uk/wp-content/uploads/2020/09/E-rostering_meaningful_use_standards.pdf)
- Level 0 is described as e-rostering software being procured or in place, but with fewer than 90% of employees fully accounted for on the system. **[search excerpt]** — [NHS England meaningful use standards](https://www.england.nhs.uk/wp-content/uploads/2020/09/E-rostering_meaningful_use_standards.pdf)
- The standards are meant to be used alongside e-job planning standards (for doctors and AHPs), and trusts should adopt both together. **[search excerpt]** — [NHS England meaningful use standards](https://www.england.nhs.uk/wp-content/uploads/2020/09/E-rostering_meaningful_use_standards.pdf); [E-job planning meaningful use standards](https://www.england.nhs.uk/wp-content/uploads/2020/09/E-job_planning_meaningful_use_standards.pdf)
- Policy driver: the NHS Long Term Plan committed that "by 2021, all clinical staff working in the NHS will be deployed using an electronic roster or e-job plan". NHS England runs an annual workforce deployment software survey that collects each trust's level of attainment (surveys exist for 2022, 2024 and 2025). **[search excerpt]** — [NHS England workforce deployment systems](https://england.nhs.uk/workforce-deployment-systems); [Workforce deployment software survey 2025](https://www.engage.england.nhs.uk/consultation/workforce-deployment-software-2025/)
- NHS England also publishes a workforce deployment systems software requirements specification, which can serve as a functional checklist for procurement. **[search excerpt, document title only]** — [WDS software requirements specifications](https://www.england.nhs.uk/wp-content/uploads/2020/09/WDS_software_requirements_specifications.pdf)

**Carter review**
- Lord Carter's review (2016) recommended that all NHS trusts adopt e-rostering by October 2018. It found existing use immature, with few trusts using the full functionality, and argued e-rostering could create a fair and transparent working environment while reducing dependency on expensive bank and agency staff. **[search excerpt]** — [Drake 2019, e-Roster policy: insights and implications, Health Informatics Journal](https://journals.sagepub.com/doi/10.1177/1460458217724579); [SHU repository version](https://shura.shu.ac.uk/16150/1/HIJ%20Proof%20-%20revised.pdf)
- Carter observed "variation … in policies and practices such as rostering" across trusts. **[search excerpt]** — [Drake 2019](https://journals.sagepub.com/doi/10.1177/1460458217724579)
- CHPPD was developed in line with Lord Carter's recommendations as a benchmark across peer trusts and wards. NHS England guidance says CHPPD monitoring can be delivered in or alongside e-rostering software to help assess daily operational staffing requirements. **[search excerpt]** — [NHS England, CHPPD guidance for all inpatient trusts](https://www.england.nhs.uk/long-read/care-hours-per-patient-day-chppd-guidance-for-all-inpatient-trusts/)
- Nursing workforce experts questioned CHPPD when it was introduced in 2016. **[search excerpt, headline only]** — [Nursing Times, Feb 2016](https://www.nursingtimes.net/news/workforce/nursing-workforce-experts-question-new-staffing-metric-06-02-2016/)

**CHPPD definition**
- CHPPD = (hours of registered nurses, midwives and AHPs on the ward roster + hours of healthcare support workers) ÷ every 24 hours of inpatient admissions. Patient hours can be approximated by the midnight patient count. Reports split RN, midwife, AHP and HCSW hours. Data is published through the Model Hospital service. **[search excerpt]** — [NHS Digital, CHPPD data collection](https://digital.nhs.uk/data-and-information/data-collections-and-data-sets/data-collections/care-hours-per-patient-day-chppd); [NHS data standard: CHPPD](https://www.standards.nhs.uk/published-standards/care-hours-per-patient-day)
- The US equivalent is Nursing Hours Per Patient Day (NQF #0205): productive hours worked by RN, LPN and UAP with direct care responsibilities ÷ patient days. **[search excerpt]** — [NQF Measure 0205](https://www.qualityforum.org/Projects/n-r/Patient_Safety/Measure_Worksheet_-_0205.aspx); [CDC NHSN Nurse Staffing Indicator Protocol](https://www.cdc.gov/nhsn/psc/nshi/Nurse-Staffing-Indicator-Protocol508c.pdf)

**Rostering KPIs (national guidance and trust policies)**
- NHS England's e-rostering guidance (2020) names the core KPIs as roster approval timing, headroom and net hours. One measure is the share of rosters approved **six weeks** before the roster start date. **[search excerpt]** — [NHS England, E-rostering the clinical workforce (2020)](https://www.england.nhs.uk/wp-content/uploads/2020/09/e-rostering-guidance.pdf)
- "Net hours" means planned versus delivered hours per WTE: the cumulative variance between planned contracted hours and actual delivered hours, excluding doctors in training. The target is a variance of **less than 13 hours per WTE**. **[search excerpt]** — [NHS England e-rostering guidance](https://www.england.nhs.uk/wp-content/uploads/2020/09/e-rostering-guidance.pdf)
- Headroom is the budgeted allowance for annual leave, sickness and other unavailability. Actual use should be compared with the budget, with monthly KPI reporting that includes contracted hours not used per month (cumulative net hours). Trusts should agree definitions of key terms such as headroom. **[search excerpt]** — [NHS England e-rostering guidance](https://www.england.nhs.uk/wp-content/uploads/2020/09/e-rostering-guidance.pdf); [Nursing & Midwifery e-rostering good practice guide (2019)](https://www.england.nhs.uk/wp-content/uploads/2020/08/20190903_UPDATED_Nursing_Midwifery_E-Rostering_Guidance_September_2019.pdf)
- Approval has two tiers: the roster creator gives initial approval, and a senior clinician gives final sign-off. The guidance includes a pre-approval roster checklist. **[search excerpt]** — [NHS England e-rostering guidance](https://www.england.nhs.uk/wp-content/uploads/2020/09/e-rostering-guidance.pdf)
- Local trust thresholds vary. **[search excerpt]**
  - Leicestershire Partnership raised its roster-approval KPI from 6 to **12 weeks**, and caps unused hours at one shift or 7.5 h, whichever is greater. — [LPT Electronic Rostering Policy (2025)](https://www.leicspart.nhs.uk/wp-content/uploads/2022/11/Electronic-Rostering-Policy-July-2025-v-7a-Exp-Oct-28.pdf)
  - Royal Cornwall sets headroom at **21.5%**. — [RCHT Roster Policy](https://doclibrary-rcht.cornwall.nhs.uk/DocumentsLibrary/RoyalCornwallHospitalsTrust/HumanResources/RosterPolicy.pdf)
  - Another trust policy says the "Net Hours Left balance should not exceed 15 hours at the end of a roster period". — [SaTH E-Roster Policy W14](https://www.sath.nhs.uk/wp-content/uploads/2023/06/E-Roster-of-Staff-Policy-W14.pdf)
- One trust added e-roster rules on the maximum number of people on leave at once. Moving leave requests onto the system helped it influence when staff took leave. **[search excerpt]** — [NHS England e-rostering guidance](https://www.england.nhs.uk/wp-content/uploads/2020/09/e-rostering-guidance.pdf)
- NSW Health (Australia) is a comparator governance model. The roster creator reconciles the roster against agreed measures, and a separate authorised approver publishes it. NSW also requires processes to review leave requests and high leave balances, and publishes a "rostering capability matrix" and a cost-effective rostering tip sheet. **[search excerpt]** — [NSW Health, Cost effective rostering](https://www.health.nsw.gov.au/Rostering/Pages/tips-cost-effective-rostering.aspx); [NSW rostering process flowchart](https://www.health.nsw.gov.au/Rostering/Pages/rostering-process-flowchart.aspx); [NSW Rostering Capability Matrix](https://www.health.nsw.gov.au/Rostering/Pages/rostering-capability-matrix.aspx); [SESLHD Rostering Best Practice](https://www.seslhd.health.nsw.gov.au/sites/default/files/documents/SESLHDPR%20529%20-%20Rostering%20Best%20Practice.pdf)

**Self-rostering / team rostering evidence**
- O'Connell et al. (J Clin Nurs, mixed-methods systematic review of 18 studies) found the effect of electronic and self-rostering on organisations and staff was "predominantly positive", and self-rostering was linked to higher retention. However, self-rostering was "less equitable than fixed rostering", was associated with increased overtime, and correlated with more requests for shift changes. The authors call for RCTs and longitudinal studies. **[search excerpt]** — [UCC, The impact of electronic and self-rostering systems… systematic review](https://research.ucc.ie/en/publications/the-impact-of-electronic-and-self-rostering-systems-on-healthcare/); [QxMD record, PMID 38481071](https://read.qxmd.com/read/38481071/the-impact-of-electronic-and-self-rostering-systems-on-healthcare-organisations-and-healthcare-workers-a-mixed-method-systematic-review)
- Webster & Archibald (Nursing Management, 2022, UK literature review) found self-rostering had a positive effect on nurses' work-life balance and job satisfaction. They warn it should be assessed for suitability before implementation. **[search excerpt]** — [RCNi, Self-rostering, work-life balance and job satisfaction in UK nursing](https://journals.rcni.com/nursing-management/evidence-and-practice/selfrostering-worklife-balance-and-job-satisfaction-in-uk-nursing-a-literature-review-nm.2022.e2048); [Dundee repository](https://discovery.dundee.ac.uk/en/publications/self-rostering-work-life-balance-and-job-satisfaction-in-uk-nursi/)
- An Otago integrative review says studies "indicate self-rostering can help with retention of nurses, yet this is not a universal system". **[search excerpt]** — [Otago archive](https://ourarchive.otago.ac.nz/esploro/outputs/graduate/The-aspects-of-roster-patterns-and/9926566535201891)

### Inferences
- A Mongolian time system can copy the NHS KPI set almost directly, because these KPIs only need roster data plus actual-attendance data: approval lead time, net hours per WTE, headroom use by category, unused contracted hours, and extra or overtime shifts as % of hours.
- A 4–6 week approval lead time is more realistic as a starting KPI than 12 weeks.
- Self-rostering should be "rules-bound": staff request shifts, then the manager balances against minimum skill-mix and fairness rules. This keeps the satisfaction benefit while limiting the inequity and overtime risk.

### Gaps
- The "annual leave 11–17% headroom" range in the brief could not be confirmed from a fetched source, because the NHS PDFs were not reachable. Only Royal Cornwall's total headroom of 21.5% was found. Verify the figure in the 2019 NHS Nursing & Midwifery e-rostering guide.
- The full text of each level-of-attainment standard (Levels 1–4) was not retrieved.
- No source confirmed that the Carter report itself specified a 6-week approval lead time. The 6-week KPI comes from the later NHS England guidance.
- No quantitative national NHS figures (for example, % of trusts at Level 3 or above in 2025) were found.

---

## 2. Workload/acuity-based staffing tools (SNCT, PPR 2.0, Korean nurse grade system)

### Takeaway
Acuity tools convert a daily patient classification into required staff. SNCT multiplies daily patient counts per acuity level by a WTE multiplier to set the **establishment**, which is increasingly also used for shift-level shortfall tracking. PPR 2.0 assigns minute values per patient category plus a basic daily value and an admission value. Korea links insurance nursing fees to nurse-staffing grades based on beds per nurse. All of these tools support professional judgement rather than replace it.

### Cited Findings
**SNCT (Shelford Group, UK)**
- Patients are classified at least daily into one of five acuity/dependency groups. Each group has a multiplier for the nursing staff it needs. The ward's weighted average multiplier × patient count gives the required establishment, which **includes an uplift for leave and sickness (22% in the study)**. For hours, the authors used 37.5 h/week per WTE and removed the 22% uplift. The multipliers exclude 1:1 "specialling". **[fetched]** — [Griffiths et al. 2020, BMJ Open / PMC7232629](https://pmc.ncbi.nlm.nih.gov/articles/PMC7232629)
- The handbook recommends at least 20 days of data to set establishment. With 20 days, mean precision was 4.1% (range 0.6–13.5%), and the average 95% CI width was about 2.9 WTE. More days helped only slowly: even at 180 days, only 53 of 77 units reached ±1 WTE. The authors suggest moving averages or statistical process control instead of periodic reviews. **[fetched]** — [PMC7232629](https://pmc.ncbi.nlm.nih.gov/articles/PMC7232629)
- At shift level, each RN hour-per-patient-day shortfall against SNCT was linked to 11% lower odds of nurses reporting "enough staff for quality", 14% higher odds of care left undone, and 12% higher odds of missed breaks. The relationship was linear, with no threshold at the SNCT level. The tool aids professional judgement and does not replace it. **[fetched]** — [PMC7232629](https://pmc.ncbi.nlm.nih.gov/articles/PMC7232629)
- The levels are 0, 1a, 1b, 2 and 3. Levels 0, 1a and 1b typically apply on general wards, and the highest matching level is always chosen. Current adult multipliers are based on about 40,000 care episodes. The adult tool is not validated for Acute Medical Units, and the Children & Young People tool was updated in 2026, making previous versions invalid. The tool is licensed through the Shelford Group. **[search excerpt]** — [Shelford Group SNCT](https://shelfordgroup.org/safer-nursing-care-tool/); [NHS England SNCT page](https://england.nhs.uk/nursingmidwifery/safer-staffing-nursing-and-midwifery/safer-nursing-care-tool); [NICE-endorsed SNCT resource](https://nice.org.uk/guidance/sg1/resources/endorsed-resource-the-safer-nursing-care-tool-snct-pdf-15479296981)

**PPR 2.0 (Germany)**
- PPR 2.0 is an interim instrument for direct-care nursing need on somatic adult bed wards. Patients are graded on general care (A1–A4) and special care (S1–S4) levels, each with minute values, plus a **basic value per patient per day** and a **case/admission value**. Required posts = sum of (minute values × patient counts) + admission minutes + half values for day-case patients. **[search excerpt]** — [DKG PPR 2.0 Anwendungsvorschriften (04.04.2023)](https://www.dkgev.de/fileadmin/default/Mediapool/2_Themen/2.5._Personal_und_Weiterbildung/PPR_2.0_Anwendungsvorschriften_Stand_04.04.23.pdf); [Munich city council document](https://risi.muenchen.de/risi/dokument/v/6288697); [DKG summary 14.01.2020](https://www.dkgev.de/fileadmin/default/Mediapool/2_Themen/2.5._Personal_und_Weiterbildung/2.5.0._PPR_2.0/Zusammenfassung_und_Stand_des_Verfahrens_14.1.2020.pdf)
- According to Forum Verlag, PPR 2.0 has applied in German hospitals since 1 July 2024 under the Pflegepersonalbemessungsverordnung (PPBV), with a night interval of 22:00–06:00. Critics cite a very high documentation burden. **[search excerpt, secondary source]** — [Forum Verlag](https://forum-verlag.com/fachwissen/gesundheitswesen-und-pflege/ppr-2-0/); [BMG glossary](https://www.bundesgesundheitsministerium.de/service/begriffe-von-a-z/p/pflegepersonalbemessung-im-krankenhaus.html)
- The Bundestag Research Service (WD 8-008/26, 2026) records criticism of "unrealistic" minute values and a lack of nursing-diagnostic grounding. **[search excerpt]** — [Bundestag WD 8-008-26](https://www.bundestag.de/resource/blob/1167276/WD-8-008-26.pdf)

**Korea nurse staffing grade (간호관리료 차등제)**
- Insurance inpatient nursing fees are differentiated by grade, Grade 1 (best) to Grade 6/7, based on the **beds-per-nurse** ratio. The Medical Service Act staffing standard instead uses inpatients per nurse. **[search excerpt]** — [KoreaScience 2008: Changes in hospital nurse staffing after differentiated nursing fees](https://koreascience.kr/article/JAKO200833339000425.page?lang=en); [KoreaScience 2013: DRG fee adjustment reflecting nurse staffing grades](https://koreascience.kr/article/JAKO201310236202674.page)
- In 2008, tertiary hospitals were mostly at Grade 3 (49%) and Grade 4 (35%), up from 63% at Grade 6 in 1999. However, 92% of non-general hospitals stayed at Grade 6 or 7. **[search excerpt]** — [KoreaScience 2008](https://koreascience.kr/article/JAKO200833339000425.page?lang=en)
- A 2013 study found DRG fees encouraged hospitals to lower staffing grades, because the cost saving exceeded the fee difference. **[search excerpt]** — [KoreaScience 2013](https://koreascience.kr/article/JAKO201310236202674.page)
- A 2022 proposal for the Korean Hospital Nurses Association suggested grades from 1:6 (Grade 1) to 1:12 (Grade 5), with fees based on nursing hours per patient day. This is a proposal, not confirmed policy. **[search excerpt]** — [KoreaScience 2022](https://koreascience.kr/article/JAKO202226259066953.pdf)

### Inferences
- There are two levels of use, and a time system needs both:
  - **Establishment-setting** (annual or semi-annual): SNCT-style multipliers with a headroom uplift.
  - **Shift-level required hours**: today's patient classification × hours per category, compared with rostered and actual hours. This gives "required vs planned vs actual" per shift.
- A Mongolian HIS that already records inpatient census (and ideally a daily nursing-dependency score) can supply the denominator for CHPPD and the acuity input. A simple 3–4 level classification captured daily in the HIS is feasible. Local multipliers would need calibration through a time-and-motion study, because SNCT multipliers are licensed and UK-validated.
- The Korean experience warns that if staffing grades are tied to payment without adequate fee differentials, hospitals game toward cheaper grades.

### Gaps
- The actual SNCT multiplier values and the PPR 2.0 minute tables were not retrieved (SNCT is licensed; the PPR tables are in the DKG PDF, which was not fetched).
- No source confirmed whether Germany replaced PPR 2.0 with a successor instrument by end-2025 or 2026.
- The current Korean grade thresholds and fee amounts (HIRA 2025/2026) were not verified.

---

## 3. Time & attendance: capture methods, integrations, exceptions, overtime approval, on-call, data protection

### Takeaway
Modern hospital time & attendance (T&A) compares clock events (biometric, badge/RFID, or mobile) against the published roster, flags exceptions (missed punch, late, early leave, unrostered attendance, missed breaks, overtime over threshold), routes them for manager approval, and only then exports approved hours, with codes, to payroll. In Mongolia, biometric data is "sensitive" under the 2021 Personal Data Protection Law. Written consent, a Mongolia-located server and specific technical safeguards apply, and secondary sources report restrictions on employer use of fingerprints.

### Cited Findings
**Functions (vendor descriptions only, not independent evidence)**
- Vendors describe automatic flagging of overtime, missed breaks and back-to-back shifts. Timesheets are compared with scheduled hours so corrections happen before bulk approval, and missed-punch and overtime approvals are consolidated in one manager dashboard. **[search excerpt, vendor marketing]** — [Humanforce, healthcare T&A](https://www.humanforce.com/resources/smarter-time-attendance-tracking-in-healthcare); [Workforce.com healthcare T&A](https://www.workforce.com/industry/healthcare/time-attendance)
- Biometric capture uses fingerprint, face or iris to prevent "buddy punching", with fixed or mobile terminals. Some platforms verify a clock-in against the planned shift and the required qualifications. **[search excerpt, vendor marketing]** — [OpenTimeClock, hospitals](https://opentimeclock.com/blog/hospitals-attendance.html); [Softworks hospitals](https://softworks.com/hospitals)
- Vendors describe two-way payroll sync, in which hours and leave flow to payroll once attendance is approved, and inaccurate attendance records as a common source of payroll errors. Existing door-access badge hardware can be linked to T&A instead of replaced. **[search excerpt, vendor marketing]** — [Workforce.com](https://www.workforce.com/industry/healthcare/time-attendance); [TimeClock365 healthcare](https://timeclock365.com/healthcare-medicine/)
- NHS framing: CHPPD and staffing monitoring can run in or alongside e-rostering software. Workforce deployment systems cover rostering, e-job planning and safe-staffing modules. **[search excerpt]** — [NHS England CHPPD guidance](https://www.england.nhs.uk/long-read/care-hours-per-patient-day-chppd-guidance-for-all-inpatient-trusts/); [NHS England workforce deployment systems](https://england.nhs.uk/workforce-deployment-systems)

**Data protection (Mongolia)**
- The Law on Personal Data Protection was adopted 17 December 2021 and in force from 1 May 2022, repealing the Law on Personal Secrets. **[search excerpt]** — [DataGuidance overview](https://www.dataguidance.com/notes/mongolia-data-protection-overview); [PwC Mongolia tax alert 02/2022](https://www.pwc.com/mn/en/tax_alerts/tax_alert_02_2022.html); [legalinfo.mn unofficial English translation](https://legalinfo.mn/en/edtl/16532053734461)
- Biometric and genetic data are "sensitive data". Biometric data means information that can identify a person through equipment, technology and software. **[search excerpt]** — [PwC Legal Insight, 24 Feb 2025](https://www.pwc.com/mn/en/services/legal_mn/legal-articles/legal_insights_feb_24_2025.html)
- Processing generally requires the data subject's written consent (paper or electronic) under Articles 8.1 and 8.3, unless law provides otherwise. **[search excerpt]** — [GRATA via Mondaq, Data protection and employee privacy in Mongolia](https://www.mondaq.com/privacy-protection/1520978/data-protection-and-employee-privacy-in-mongolia); [GRATA original](https://gratanet.com/publications/data-protection-and-employee-privacy-in-mongolia)
- GRATA's summary states that an employer may use **biometric data other than fingerprints**, with employee consent, to identify and verify employees under internal labour rules, and must disclose and get consent for any third-party transfers. The extract was garbled, so verify against the statute. **[search excerpt, needs verification]** — [GRATA via Mondaq](https://www.mondaq.com/privacy-protection/1520978/data-protection-and-employee-privacy-in-mongolia)
- The Regulation on Sensitive Data (Ministry of Digital Development and Communications, 11 Sep 2023) requires that servers processing sensitive data be located within Mongolia. Cross-border transfer needs consent unless law or treaty provides otherwise, with no intra-group exemption. **[search excerpt]** — [PwC Legal Insight Feb 2025](https://www.pwc.com/mn/en/services/legal_mn/legal-articles/legal_insights_feb_24_2025.html); [PwC PDF version](https://www.pwc.com/mn/en/assets/pdf/legal/legal_insights/legal_insight_feb_24_2025_en.pdf)

### Inferences
- For a Mongolian hospital, the lowest-risk capture options are:
  - Face recognition on a terminal, with written consent and templates stored only on a server in Mongolia.
  - Non-biometric options: an RFID staff card (often already used for door access), or a PIN/QR code with a mobile app and geofencing on the hospital network.
  - Fingerprint should be avoided until the "other than fingerprints" restriction is confirmed in the statute text.
- A minimum exception catalogue should cover: no-show; late start beyond a grace period (for example 10 min); early leave; clock-in without a rostered shift; shift extended beyond a threshold, which counts as overtime only after approval; missed or short break; rest under 11 h between shifts; and on-call callout logged with start and end times.
- An overtime workflow should support pre-authorisation where possible (the requesting unit plus a reason code, such as acuity spike, sickness cover or emergency), then retro-approval by the head nurse/department head within 24–72 h. Unapproved excess time stays "attendance" but is not paid as overtime, and is shown on a KPI report.

### Gaps
- No independent (non-vendor) evaluation of hospital T&A systems or their effect on payroll accuracy was found.
- No functional documentation was retrieved for Allocate/RLDatix HealthRoster/SafeCare, UKG/Kronos or Dedalus. Their specific features (for example SafeCare's acuity-driven redeployment) are not covered here, beyond the general functions above.
- The statute text of Mongolian PDPL Articles 8 and 10 (employee biometrics) was not verified, because pwc.com was unreachable from this session and only search excerpts are available.

---

## 4. How time data feeds pay and KPIs

### Takeaway
Approved time records should be coded by pay category (ordinary, overtime, night, rest-day/holiday, on-call standby, on-call callout, leave types). These codes drive Mongolian statutory premiums (overtime ≥1.5×, holidays ≥2×, night ≥1.2×), and the same records feed workforce KPIs. NHS-style KPIs (net hours, headroom use, sickness %, overtime/bank %, approval lead time, CHPPD) are all derived from the same roster-plus-actuals dataset.

### Cited Findings
**Mongolian statutory parameters (Labour Law revised 2 July 2021, in force 1 January 2022)**
- Ordinary working time is ≤40 h/week and 8 h/day. The maximum weekly hours are 56, overtime is capped at 4 h/day, and minors may not work overtime. **[search excerpt of official English translation]** — [Invest Mongolia, Law on Labour (2021)](https://investmongolia.gov.mn/wp-content/uploads/2023/11/Law-on-Labor-1.pdf); [legalinfo.mn Mongolian text](https://legalinfo.mn/mn/edtl/16532053891911)
- Premiums apply where no time off in lieu is given:
  - Overtime: ≥1.5× average salary.
  - Public holiday work: ≥2×.
  - Night work: ≥1.2×.
  - Night-hour additional pay is added on top where night hours overlap with overtime or holidays.

  Night hours are roughly 22:00–06:00 according to secondary guides. **[search excerpt]** — [Invest Mongolia, Law on Labour](https://investmongolia.gov.mn/wp-content/uploads/2023/11/Law-on-Labor-1.pdf); [PwC Mongolia, Revised Labour Law and payroll](https://www.pwc.com/mn/en/tax_alerts/pdf/tax_alert_04_2021a.pdf); [Rivermate, Mongolia working hours](https://rivermate.com/guides/mongolia/working-hours)
- Conflict: a World Bank paper states overtime pay must be ≥1.25× the regular rate, which differs from the 1.5× in the official translation. The official text is preferred. **[search excerpt]** — [World Bank, Reforming labor law… Mongolia](https://documents1.worldbank.org/curated/en/099061424103524410/pdf/P174453150aba60211a92a10e239fc50be6.pdf)

**KPI definitions available from NHS sources (see Q1 for citations)**
- Net hours per WTE (target under 13 h variance), headroom use vs budget, monthly unused contracted hours, and the share of rosters approved ≥6 weeks ahead. **[search excerpt]** — [NHS England e-rostering guidance](https://www.england.nhs.uk/wp-content/uploads/2020/09/e-rostering-guidance.pdf)
- CHPPD by staff group. **[search excerpt]** — [NHS Digital CHPPD](https://digital.nhs.uk/data-and-information/data-collections-and-data-sets/data-collections/care-hours-per-patient-day-chppd)
- Shift-level RN shortfall vs acuity-required hours, linked to missed care and missed breaks. **[fetched]** — [PMC7232629](https://pmc.ncbi.nlm.nih.gov/articles/PMC7232629)

### Inferences
- Proposed pay-code mapping for Mongolia (to verify with HR/legal). Each approved time segment is split by clock time and calendar:
  - ORD: ordinary hours.
  - OT: approved overtime, 1.5×.
  - NGT: hours between 22:00 and 06:00, +0.2× or more as a supplement on top of the base or OT rate.
  - HOL: public-holiday hours, 2×.
  - OC-S: on-call standby, at a locally agreed allowance.
  - OC-C: on-call callout hours, paid as OT/NGT according to timing.
  - TOIL: time off in lieu, which removes the premium.
- A KPI set the same dataset can produce monthly per ward:
  1. Roster published ≥4–6 weeks ahead (%).
  2. Net hours balance per WTE.
  3. Headroom use by category: annual leave %, sickness absence % (sick hours ÷ contracted hours), study leave %.
  4. Overtime hours as % of contracted hours, with the % pre-approved.
  5. Extra staff/agency hours %.
  6. Fill rate (actual ÷ planned hours, split day/night and RN/support).
  7. CHPPD vs acuity-required hours.
  8. Fatigue breaches (count of <11 h rest, >X consecutive nights, >56 h week).
  9. Exception closure time.
  10. Red-flag events (see Q5).

### Gaps
- Mongolian rules for on-call (standby) compensation in the health sector, and any sector-specific Ministry of Health order on doctors' and nurses' duty hours, were not found.
- The exact article numbers for the night-work and overtime premiums (described as Articles 84–98 and 109 in a search summary) were not verified by a fetch.

---

## 5. Fatigue risk management and safe-staffing escalation (NICE SG1 red flags)

### Takeaway
Fatigue rules in time systems normally encode Working Time limits: an average of 48 h/week in the UK, 11 h daily rest and break entitlements. Occupational health experts argue that compliance alone does not control fatigue risk and call for a fatigue risk management system. NICE SG1 requires the nurse in charge to monitor "nursing red flag events" every 24 h, with immediate escalation, and requires the hospital to have a reporting system open to staff, patients and relatives.

### Cited Findings
**Fatigue**
- UK Working Time Regulations set an average 48 h/week over a usual 17-week reference period (with an opt-out), 11 consecutive hours of daily rest per 24 h, and a 20-minute break if the day is over 6 h. The daily and weekly rest provisions cannot be waived. **[search excerpt]** — [BMA, Doctors and the EWTD](https://www.bma.org.uk/ewtd); [RCN, Working time, rest breaks, on-call and night work](https://www.rcn.org.uk/get-help/rcn-advice/working-time-rest-breaks-on-call-and-night-work)
- The RCN says 12-hour shifts are legal, but generally require 11 consecutive hours' rest between them. **[search excerpt]** — [RCN](https://www.rcn.org.uk/get-help/rcn-advice/working-time-rest-breaks-on-call-and-night-work)
- The North West NHS consultant occupational health consensus (Feb 2025) states that "complying with the Working Time Regulations is not sufficient to control the risks arising from worker fatigue". It recommends treating fatigue as a hazard on the risk register, backed by a fatigue risk management strategy. **[search excerpt]** — [SOM, NW NHS OH consensus on fatigue risk management (2025)](https://www.som.org.uk/sites/som.org.uk/files/North-west_NHS_Consultant_OH_Physicians_Consensus_document_on_fatigue_risk_management_Feb2025.pdf)
- NHS Employers publishes guidance on the health, safety and wellbeing of shift workers in healthcare (2024). **[search excerpt, title only]** — [NHS Employers](https://www.nhsemployers.org/publications/health-safety-and-wellbeing-shift-workers-healthcare)
- UK rail regulator (ORR) guidance on fatigue lists these elements: design of working patterns and rosters, risk-assessing roster changes, monitoring fatigue levels, and fatigue education. It is useful as a structured template. **[search excerpt]** — [ORR, Working patterns and fatigue](https://orr.gov.uk/rail/publications/guidance/health-and-safety/working-patterns-fatigue)
- In Mongolia, a 2026 mixed-methods study of physicians and nurses found workload associated with presenteeism (working while ill; AOR = 2.08, p < 0.001), with managers citing heavy workload, shortages and informal norms. **[search excerpt]** — [AIMS Public Health 2026](https://www.aimspress.com/aimspress-data/aimsph/2026/3/PDF/publichealth-13-03-040.pdf)

**NICE SG1 safe staffing red flags**
- The nurse in charge of each shift should monitor nursing red flag events throughout each 24-hour period. A red flag should prompt an immediate escalation response. **[search excerpt]** — [NICE SG1 Recommendations](https://www.nice.org.uk/guidance/sg1/chapter/Recommendations)
- Examples listed include an unplanned omission in providing patient medications, and fewer than two registered nurses on a ward during any shift. Other red flags may be agreed locally. **[search excerpt]** — [NHS England, safe staffing adult inpatient appendices (2021)](https://www.england.nhs.uk/wp-content/uploads/2021/05/safe-staffing-adult-in-patient-appendices.pdf)
- NICE also cites failure to provide basic care such as pain relief or help to use the bathroom as red-flag events. **[search excerpt]** — [NICE news release](https://www.nice.org.uk/News/Article/nice-unveils-safe-staffing-plans-for-nursing-care-in-wards)
- Hospitals need a system so that any nursing team member, patient or relative can report red flag events, and these should be analysed periodically. **[search excerpt]** — [NICE SG1](https://www.nice.org.uk/guidance/sg1/chapter/Recommendations)
- From recall, other SG1 red flags (to verify on the NICE page) include: delay over 30 minutes in pain relief; vital signs not assessed or recorded as planned; delay or omission of intentional rounding; and a shortfall of more than 8 hours or 25% of RN time on a shift. **[NOT verified in this session; nice.org.uk returned 403]**

### Inferences
- The time system can enforce hard rules at roster-build time and soft rules at clock time. Hard rules: minimum rest between shifts (11 h), maximum consecutive night shifts, the Mongolian maximum of 56 h/week and 4 h/day of overtime. Soft rules: an alert when a clock-out implies a rest breach for the next rostered shift.
- A "red flag" button in the HIS or T&A app, tied to the ward-shift record, plus automated red flags computed from data, would implement SG1 cheaply. Data-driven flags include: under 2 RNs clocked in; actual RN hours more than 25% below acuity-required hours; and a medication omission recorded in the HIS eMAR.

### Gaps
- The full verbatim NICE SG1 red-flag list was not verified (403). Mongolian-specific fatigue limits for health workers beyond the general Labour Law were not found.

---

## 6. Applicability to Mongolia: what a mid-size hospital with an existing HIS can implement; low-cost options; step plan

### Takeaway
Mongolia has a documented nurse shortage and heavy workloads. Labour Law premiums are simple to codify, and data-protection rules restrict biometrics and require local hosting. A mid-size hospital can build a phased, low-cost system on its existing HIS:
1. Electronic roster with approval workflow.
2. Card or face clock-in reconciled to the roster.
3. Exception and overtime approval feeding a payroll export.
4. A KPI dashboard.
5. A daily acuity score in the HIS for required-hours and CHPPD.

### Cited Findings
- A 2022 policy analysis reports 42.14 nurses per 10,000 people in Mongolia and a shortage "severe enough to endanger patient safety". It cites a lack of strategic planning and regulation and low status of nurses as obstacles. **[search excerpt]** — [Yonsei repository thesis/analysis](https://ir.ymlib.yonsei.ac.kr/bitstream/22282913/205032/1/T016480.pdf); see also [WHO National Health Workforce Accounts, Mongolia](https://apps.who.int/nhwaportal/Sown/Files?name=MNG)
- In 2024, the director of Mongolia's First Central Hospital cited burnout from heavy workloads and a critical nurse shortage, estimating about 30 more nurses were needed at that hospital. **[search excerpt]** — [First Central Hospital (unte.moh.gov.mn)](https://www.unte.moh.gov.mn/a/826?locale=en)
- A 2019 survey of 100 Mongolian vs 100 Japanese nurses found lower workload-related job satisfaction in Mongolia, and recommended raising nurses' occupational status and salary. **[search excerpt]** — [Journal of Rural Medicine 2019](https://www.jstage.jst.go.jp/article/jrm/14/2/14_3020/_article/)
- Legal parameters (40/56 h, 4 h/day OT, 1.5×/2×/1.2× premiums) — see Q4. Data parameters (sensitive biometrics, written consent, in-country server) — see Q3.
- The SNCT evidence shows acuity tools need at least 20 days of data, and precision remains limited. This supports a moving-average/SPC approach. **[fetched]** — [PMC7232629](https://pmc.ncbi.nlm.nih.gov/articles/PMC7232629)
- NHS NSW-style governance (separate creator and approver, leave review) and NHS level-of-attainment staging offer a maturity path. — [NSW Health](https://www.health.nsw.gov.au/Rostering/Pages/rostering-capability-matrix.aspx); [NHS England meaningful use standards](https://www.england.nhs.uk/wp-content/uploads/2020/09/E-rostering_meaningful_use_standards.pdf) **[search excerpt]**

### Inferences (proposed design and step plan; author's synthesis, not sourced as a single recommendation)

**Step 0 (month 0–1): Rules and data foundation**
- Codify shift types (D/E/N/long day, on-call standby), pay codes (ORD, OT, NGT, HOL, OC-S, OC-C, TOIL, leave types), and roster rules (minimum RN per shift per ward, ≥11 h rest, ≤56 h/week, ≤4 h OT/day, maximum consecutive nights).
- Agree the headroom definition and target per category: annual leave, sickness, training. Start from a measured baseline, because no confirmed national figure exists.
- Sign a DPIA-style assessment and get staff consent forms if biometrics are used. Host on a server in Mongolia.

**Step 1 (months 1–3): E-roster module, inside the HIS or as a light add-on**
- Ward rosters of 4 weeks, built 4–6 weeks ahead, with a creator and an approver (head nurse, then nursing director).
- Leave requests in the system, with caps on how many staff can be on leave at once.
- Optional "rules-bound self-rostering" pilot on 1–2 wards, measuring satisfaction, overtime and fairness.

**Step 2 (months 2–4): Clock-in**
- Reuse existing RFID door cards or install face-recognition terminals at ward or entrance points.
- Add a mobile/PWA fallback with hospital-Wi-Fi or geofence check for on-call callouts.
- Every punch is matched to a rostered shift.

**Step 3 (months 3–6): Exceptions and overtime workflow**
- An automatic exception queue (missed punch, late, early, unrostered, extended, rest breach), with reason codes.
- Overtime pre-authorisation or retro-approval within 72 h, and an auditable trail.
- A monthly payroll export (CSV/API) of approved hours by pay code to the existing payroll/HR system.

**Step 4 (months 4–8): Acuity and safe staffing**
- A daily 3–4 level nursing-dependency score in the HIS at a fixed time (for example 14:00), with locally calibrated hours per level from a 2–4 week time study.
- Show required vs rostered vs clocked hours per shift, plus CHPPD.
- Data-driven red flags plus a manual red-flag button, escalating to the nursing duty manager.

**Step 5 (months 6–12): KPI dashboard and governance**
- A monthly ward and hospital report (KPIs listed in Q4) to the medical director and HR.
- Quarterly establishment review using a moving average of acuity data.

**Low-cost options**
- Build on the HIS database with an open-source scheduling or optimisation library, or a spreadsheet roster with structured import as an interim.
- RFID/card readers rather than biometrics, to avoid sensitive-data obligations.
- Use existing payroll software via file export rather than real-time integration at first.

**Risks**
- Garbage-in roster data.
- Manager workload for approvals.
- Staff distrust of surveillance; mitigate with transparency and with staff seeing their own hours and balances.
- Gaming of acuity scores; mitigate with audit sampling.

### Gaps
- No Mongolian Ministry of Health nurse-to-patient staffing norm or national overtime data was found. A 2018 news item gives only a nurse:doctor ratio ([UB Post via PressReader](https://www.pressreader.com/mongolia/the-ub-post/20181015/281595241496430)).
- No published Mongolian hospital case study of e-rostering or electronic T&A was found.
- No information was found on which Mongolian HIS products (or the national e-health platform) already have HR or time modules.
- Costs of specific hardware or software options in Mongolia were not researched.
