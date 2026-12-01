# International hospital KPI benchmarks: verification of flagged items ([BK], [u], †, B)

> Method note (1 Dec 2026). I tried to fetch primary pages for every priority item. Which hosts actually worked:
> - **Worked (fetched and read in full):** www.cochrane.org (abstract pages of the Cochrane reviews) and www.nice.org.uk (SG1 full recommendations).
> - **Blocked:**
>   - www.cochranelibrary.com returned HTTP 403.
>   - pubmed.ncbi.nlm.nih.gov returned a reCAPTCHA / "Invalid form" page.
>   - pmc.ncbi.nlm.nih.gov: the search page and one article loaded at first. After that, every article fetch returned a "Checking your browser" bot challenge, so I could not read the candidate PMC papers. I did not try to get around the challenge.
>   - www.degruyterbrill.com returned HTTP 202 with an empty body (bot challenge).
>   - www.jointcommissioninternational.org redirects to www.jointcommission.org, which the proxy refused (403).
> - **Fallback:** where no primary page could be fetched, I used web-search results. Items supported only by search are labelled **"search-confirmed (primary not fetched)"**. Treat them as stronger than background knowledge but weaker than CONFIRMED.
> - **Status legend:**
>   - **CONFIRMED**: primary page fetched and the figure matches.
>   - **CORRECTED**: primary page fetched and it shows a different figure or citation.
>   - **SEARCH-CONFIRMED**: an official or primary page appears in search results with the figure, but I could not fetch it.
>   - **STILL UNVERIFIED**: no primary support found this session.

## 1. Verification status summary (all priority items)

### Takeaway
Of 16 priority items, I confirmed 5 from primary pages and corrected the citation of 1. I search-confirmed 4. Two are partly confirmed (one on NICE's own page, one through search) and 4 remain unverified.
- **Confirmed:** Ivers A&F figures, Mathes P4P, NICE SG1 red flags, NICE medication-error indicator, NICE >8 patients/RN.
- **Corrected:** the Ivers review is now cited as pub5, 2026.
- **Search-confirmed:** WHO PATH six dimensions, HP2030 23.6%, KDOQI 1.4/1.2, and the six-QI size of the IFCC essential panel.
- **Partly confirmed:**
  - IFCC: the haemolysis cut-off and critical-value spec rest on secondary notes, not on the IFCC paper.
  - California ratios: ICU, OR, L&D and med-surg are search-confirmed, but ED and step-down need nuance.
- **Still unverified:** JCI 12-month OPPE interval, NQF-15 list, WHO AWaRe / TB / SDG 3.2 figures, CAP frozen-section 20 min, and physician-measure reliability figures.

### Cited Findings

| # | Item (as written in earlier notes) | Status | Verified figure / correction | Source |
|---|---|---|---|---|
| 1 | Ivers "2025" Cochrane A&F (CD000259.pub4): 292 studies, median +2.7% (IQR 0.0–8.6), mean +6.2% | **CONFIRMED (figures); CORRECTED (citation)** | All figures match. Cochrane.org now gives the citation as *Cochrane Database Syst Rev 2026, Issue 6, CD000259, DOI 10.1002/14651858.CD000259.pub5*, published 22 June 2026. Cite pub5 (2026), or say "pub4 2025, republished as pub5 2026". | [Cochrane.org CD000259](https://www.cochrane.org/CD000259/EPOC_audit-and-feedback-effects-professional-practice) |
| 2 | Mathes 2019 Cochrane P4P for hospitals: 27 studies (20 CBA, 7 ITS), 6 programmes, very small or no effect on outcomes, penalties > bonuses | **CONFIRMED** | Figures and conclusions match. Added: certainty of evidence was **very low** for all programmes; there was no meta-analysis; search date was 27 June 2018. | [Cochrane.org CD011156](https://www.cochrane.org/CD011156/EPOC_pay-performance-hospitals) |
| 3 | JCI 8th ed. SQE: OPPE required; reviewed at least every 12 months | **STILL UNVERIFIED (12-month interval)** | That JCI uses the term "ongoing professional practice evaluation" comes only from the JCI draft PDF cited in earlier notes. The "≤12 months" wording comes only from an unofficial Scribd list ("SQE.11"), edition unknown. The 8th edition took effect 1 Jan 2025. | Search only: [JCI 8th ed. news](https://jointcommissioninternational.org/resources/news/2024/07/jci-publishes-8th-edition-of-international-accreditation-standards); [JCI SQE PDF (not fetchable)](https://www.jointcommissioninternational.org/-/media/jci/jci-documents/news-and-support/news/jci-accreditation-standards-for-hospitals/staff-qualifications-and-education-sqe.pdf); [Scribd (unofficial)](https://www.scribd.com/document/432484558/Annual-Jci-Tasks-Word-List) |
| 4 | WHO PATH six dimensions | **SEARCH-CONFIRMED** | Clinical effectiveness, safety, patient centredness, production efficiency, staff orientation, **responsive** governance. One paper's spelling "responsible governance" is wrong. | Veillard et al., Int J Qual Health Care 2005: [typeset.io copy](https://www.typeset.io/pdf/a-performance-assessment-framework-for-hospitals-the-who-4g6q0qef4j.pdf); [umbrella review PMC7663881](https://pmc.ncbi.nlm.nih.gov/articles/PMC7663881/) (fetch blocked) |
| 5 | NICE SG1 nursing red flags | **CONFIRMED** | The verbatim list is in §2 below. | [NICE SG1 recommendations](https://www.nice.org.uk/guidance/sg1/chapter/1-Recommendations) |
| 6 | NICE SG1 ">8 patients per RN on day shifts" | **CONFIRMED** | NICE sets no single ratio, but cites "evidence of increased risk of harm associated with a registered nurse caring for more than 8 patients during the day shifts". | [NICE SG1](https://www.nice.org.uk/guidance/sg1/chapter/1-Recommendations) |
| 7 | NICE medication-error indicator | **CONFIRMED** | Box 3 "Safe nursing indicators", under Safety outcome measures: "Medication administration errors: record any error in the preparation, administration or omission of medication by nursing staff. The severity of the error should also be recorded." | [NICE SG1](https://www.nice.org.uk/guidance/sg1/chapter/1-Recommendations) |
| 8 | IFCC MQI: 26–27 QIs / 53 measurements; 2025 essential panel; haemolysis 0.50 g/L; critical-value spec | **PARTLY: SEARCH-CONFIRMED (panel size = 6); rest STILL UNVERIFIED** | The 2025 WG-LEPS consensus (Quebec, 17–18 June 2024) ratified **6 essential QIs**, drawn from MQI priority-1 QIs. I could not see the list of the 6 indicators, so I cannot say whether critical-value notification is among them. The count of 26 vs 27 QIs remains unresolved. | [CCLM 2025-1462 (not fetchable)](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2025-1462/html); [SelectScience summary](https://www.selectscience.net/article/advancing-patient-safety-through-essential-quality-indicators-and-informatics) |
| 9 | NQF-15 nursing-sensitive set incl. CAUTI, CLABSI, VAP | **STILL UNVERIFIED** | The PMC search returned no matching paper, and articles could not be fetched. | — |
| 10 | California ratios: ICU 1:2, OR 1:1, L&D 1:2, ED 1:4, step-down 1:3 | **PARTLY SEARCH-CONFIRMED** | **ICU 1:2, OR 1:1, L&D 1:2** (active labour) and **med-surg 1:5** are supported. The regulation calls these the *maximum* patients per licensed nurse at any one time. **ED 1:4** covers ER patients generally; ER critical-care patients are 1:2 and trauma 1:1. **Step-down 1:3** matches CDPH tables, but one source lists step-down/telemetry 1:4. Cite Title 22 §70217 directly. | [22 CCR §70217 (Cornell LII)](https://www.law.cornell.edu/regulations/california/Cal-Code-Regs-Tit-22-SS-70217); [CHA FAQ 2022](https://calhospital.org/wp-content/uploads/2022/12/FAQs-for-Hospitals-Facing-Critical-Staffing-Shortages-Updated-Dec-2022-1.pdf) |
| 11 | KDOQI 2015: spKt/V target 1.4, minimum 1.2 | **SEARCH-CONFIRMED** | Target spKt/V 1.4 per thrice-weekly session, minimum delivered 1.2 (grade 1B), unchanged from 2006. For other schedules, standard Kt/V target 2.3, minimum 2.1. | [PubMed 26498416](https://pubmed.ncbi.nlm.nih.gov/26498416/) (Am J Kidney Dis 2015;66(5):884–930; fetch blocked); [AJKD Blog](https://ajkdblog.org/2015/11/30/the-2015-kdoqi-hemodialysis-adequacy-guideline-update-whats-new/) |
| 12 | WHO AWaRe ≥60% Access target | **STILL UNVERIFIED** | Candidate paper PMC8319863 ("Progress towards antibiotic use targets…") was found, but the fetch was blocked. The UNGA 2024 target of 70% Access by 2030 is also unverified. | [PMC8319863](https://pmc.ncbi.nlm.nih.gov/articles/PMC8319863/) (not read) |
| 13 | WHO End TB: treatment success ≥90% | **STILL UNVERIFIED** | Candidate paper PMC12269608 (End TB 2025 milestones) was found, but the fetch was blocked. | [PMC12269608](https://pmc.ncbi.nlm.nih.gov/articles/PMC12269608/) (not read) |
| 14 | SDG 3.2 neonatal mortality ≤12/1,000 by 2030 | **STILL UNVERIFIED** this session | No primary page fetched. | — |
| 15 | Healthy People 2030 NTSV CS target 23.6% | **SEARCH-CONFIRMED** | MICH-06: target **23.6%**; baseline 25.9% (2018); latest 26.6% (2024), status "Getting worse". Note: one version of the official page carries an HHS disclaimer banner. | [ODPHP MICH-06 data methodology](https://odphp.health.gov/healthypeople/objectives-and-data/browse-objectives/pregnancy-and-childbirth/reduce-cesarean-births-among-low-risk-women-no-prior-births-mich-06/data-methodology); [MICH-06 data](https://odphp.health.gov/healthypeople/objectives-and-data/browse-objectives/pregnancy-and-childbirth/reduce-cesarean-births-among-low-risk-women-no-prior-births-mich-06/data) |
| 16 | CAP frozen section ≥90% within 20 min | **STILL UNVERIFIED** | The PMC search on frozen-section turnaround returned no paper stating the 20-minute benchmark, and articles could not be fetched. | — |
| 17 | Reliability / sample size for individual-physician measures (≥0.70 threshold) | **STILL UNVERIFIED** this session | PMC/PubMed were blocked. The earlier notes' sources (Scholle et al. AJMC; RAND EP20100155; PMC3669898) stand as cited but were not re-read. | — |

### Inferences
- The Cochrane, NICE and KDOQI figures can now be used without a † or [BK] flag. The HP2030 figure and the PATH dimensions are safe to use with the official citation.
- The JCI 12-month OPPE interval should not be presented as a JCI requirement. Present it as "commonly applied; confirm against the purchased JCI 8th-edition manual". The US Joint Commission's position (OPPE more often than annually) is a different framework.

### Gaps
- PMC, PubMed and De Gruyter content could not be read because of bot challenges. The items marked STILL UNVERIFIED need a manual browser check or a different access route.

## 2. Primary-source detail for confirmed items

### Takeaway
The verbatim text below comes from the fetched primary pages (Cochrane.org and NICE). It can be quoted directly in the report.

### Cited Findings
**Ivers et al., Audit and feedback (Cochrane CD000259, current version pub5, 2026)**
- Search coverage:
  - The search covered 2010 to June 2020, with updates on 28 Feb 2019 and 11 June 2020.
  - A further screen on 14 Feb 2022 added studies to "awaiting classification".
- Included studies: 292 studies with 678 arms.
  - Risk of bias: 133 (46%) low, 41 (14%) unclear, 113 (39%) high.
  - 26 (9%) were in low- and middle-income countries.
  - In 237 (81%), the recipients were physicians.
  - 138 (47%) targeted prescribing and 103 (35%) targeted test ordering.
- Main effect:
  - Across 558 dichotomous outcomes from 177 A&F-vs-control studies, the **median absolute improvement was 2.7% (IQR 0.0 to 8.6)**.
  - The meta-analysed **mean absolute increase was 6.2% (95% CI 4.1–8.2; moderate certainty)**, with **OR 1.47 (1.31–1.64)**.
  - Lower baseline performance and more co-interventions were associated with larger effects.
- What made A&F work better (meta-regression): larger effects came with
  - individual-recipient data (rather than team-level data);
  - comparison to top peers or a benchmark;
  - a local champion with whom the recipient had a relationship;
  - interactive or multimodal feedback;
  - facilitation;
  - action plans.
- What did not help:
  - No significant effect for the number of indicators, comparison with the average of all peers, or co-developed action plans.
  - **Repeated delivery was associated with lower effect size**, contrary to expectations.
- Source: [Cochrane.org](https://www.cochrane.org/CD000259/EPOC_audit-and-feedback-effects-professional-practice)

**Mathes et al., Pay for performance for hospitals (Cochrane CD011156.pub2, 2019, Issue 7)**
- Included studies: 27 studies (20 CBA, 7 ITS) covering six programmes, each analysing between 10 and 4,267 centres.
  - Countries: 24 from the USA, 2 from the UK, 1 from France.
  - Programmes: Premier HQID, Value-Based Purchasing, HAC non-payment, HRRP, Advancing Quality (England), and the French Financial Incentive to Quality Improvement programme.
- Results:
  - No meta-analysis was done.
  - Certainty of evidence was **very low** for all outcomes.
  - Effects on mortality and adverse events were "at most small".
  - Additional payments produced "only small short-term but non-sustainable effects".
  - Non-payments were slightly more effective than bonuses, and payments for quality *attainment* were slightly more effective than payments for *improvement*.
  - The effect on equity was unclear.
- Source: [Cochrane.org](https://www.cochrane.org/CD011156/EPOC_pay-performance-hospitals)

**NICE SG1, Safe staffing for nursing in adult inpatient wards in acute hospitals (published 15 July 2014)**
- **Box 2, Nursing red flags (verbatim):**
  - Unplanned omission in providing patient medications.
  - Delay of more than 30 minutes in providing pain relief.
  - Patient vital signs not assessed or recorded as outlined in the care plan.
  - Delay or omission of regular checks on patients to ensure that their fundamental care needs are met as outlined in the care plan ("intentional rounding": pain, personal needs, …).
  - A shortfall of more than 8 hours or 25% (whichever is reached first) of registered nurse time available compared with the actual requirement for the shift.
  - Less than 2 registered nurses present on a ward during any shift.
  - Other red flags may be agreed locally.
- Responding to red flags: red flags must prompt immediate escalation by the RN in charge, and red flags are monitored throughout each 24-hour period.
- **Box 3, Safe nursing indicators:**
  - Patient-reported:
    - adequacy of meeting nursing care needs;
    - adequacy of pain management;
    - adequacy of communication with the nursing team.
  - Safety outcomes:
    - falls (by NRLS harm grade);
    - pressure ulcers developed or worsened ≥72 h after admission (grade 2–4);
    - **medication administration errors** (preparation, administration or omission, with severity).
  - Staff-reported:
    - missed breaks;
    - nursing overtime.
  - Establishment measures follow the NHS England / CQC "Hard Truths" staffing data.
- Review frequency:
  - Compare indicators with the ward's own previous results **at least every 6 months**.
  - Board-level review of establishments happens **at least twice a year**.
- No single ratio is set, but more than 8 patients per RN on day shifts is linked to increased risk of harm.
- Source: [NICE SG1](https://www.nice.org.uk/guidance/sg1/chapter/1-Recommendations)

### Inferences
- NICE red flags translate directly into countable unit-level KPIs for Mongolian wards: red-flag events per 100 shifts, and the share of red flags escalated. The medication-administration-error indicator is a *nursing* safety indicator, not a pharmacy one.
- Two Ivers findings matter for KPI design:
  - Feeding back *individual* data with top-peer comparison and an action plan is the strongest design.
  - Repeated delivery did not increase the effect, so cadence should be chosen with care.

### Gaps
- I could not read the Cochrane full text (cochranelibrary.com returned 403), so subgroup effect sizes, such as the magnitude per feedback feature, are not given.

## 3. Items still unverified and recommended next steps

### Takeaway
Six items still lack primary confirmation (JCI 12-month OPPE, NQF-15 list, AWaRe ≥60%, TB ≥90%, SDG 3.2 ≤12/1,000, CAP 20-minute frozen section). Two more are only partly confirmed: the IFCC indicator details and the physician-measure reliability figures. The report should keep a flag on all of them.

### Cited Findings
- The JCI SQE chapter PDF exists at the JCI URL, but this session could not reach it because of the redirect to jointcommission.org — [JCI SQE PDF](https://www.jointcommissioninternational.org/-/media/jci/jci-documents/news-and-support/news/jci-accreditation-standards-for-hospitals/staff-qualifications-and-education-sqe.pdf)
- The 2025 IFCC essential-QI paper (6 QIs) is CCLM 2025-1462. Its Table 1 holds the list of indicators — [De Gruyter Brill](https://www.degruyterbrill.com/document/doi/10.1515/cclm-2025-1462/html)
- Candidate PMC sources identified but not read:
  - AWaRe targets: [PMC8319863](https://pmc.ncbi.nlm.nih.gov/articles/PMC8319863/)
  - End TB milestones: [PMC12269608](https://pmc.ncbi.nlm.nih.gov/articles/PMC12269608/)
  - California ratios as regulation: [PMC11067728](https://pmc.ncbi.nlm.nih.gov/articles/PMC11067728/), [PMC7491754](https://pmc.ncbi.nlm.nih.gov/articles/PMC7491754/)
  - IFCC QI sigma studies: [PMC13464699](https://pmc.ncbi.nlm.nih.gov/articles/PMC13464699/), [PMC10746809](https://pmc.ncbi.nlm.nih.gov/articles/PMC10746809/)

### Inferences
- Wording for the report:
  - **JCI 12-month OPPE:** "JCI requires ongoing evaluation; a ≤12-month review cycle is common practice (verify in the manual)".
  - **AWaRe, TB and SDG 3.2:** these are widely published WHO/UN targets. Keep the † flag, or verify on who.int / sdgs.un.org (not reachable from this session).
  - **CAP 20 minutes:** label it "commonly cited; not verified".

### Gaps
- NQF-15 list (CAUTI/CLABSI/VAP): no source found.
- CAP frozen-section 20-minute benchmark: no source found.
- Reliability ≥0.70 and minimum patient numbers per physician: not re-verified because PMC/PubMed were blocked by bot challenges.
- who.int, sdgs.un.org, ajkd.org, health.gov and jointcommission.org were not in the allowed host list.
