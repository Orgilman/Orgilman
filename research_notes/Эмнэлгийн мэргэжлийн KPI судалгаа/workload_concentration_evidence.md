# Why work and responsibility concentrate in a few people, and how to measure workload inequality (evidence for a hospital management system)

Method note: research done 2026-12-01 via web search, within a budget of about 20 tool calls. Several primary hosts (en.wikipedia.org, hermanaguinis.com, scholarworks.sjsu.edu) were blocked in this session, so many findings below are **search-excerpt findings** (labelled [excerpt]): they come from search-result snippets and summaries, not from a full read of the primary document. Findings labelled [abstract] come from an abstract or publisher summary seen in search results. Check exact numbers against the primary source before quoting them in policy documents.

## 1. Price's law, Lotka's law and Pareto 80/20: origin, tests, and whether they hold in organizations

### Takeaway
Price's square-root law comes from the bibliometrics of scientific authorship, and formal empirical tests have **not** supported it. Lotka's inverse-square law (its parent) holds only roughly, with field-specific exponents. There is no rigorous evidence that "√N employees do half the work" holds inside organizations. It is a useful heuristic and a diagnostic statistic, not an empirical law. Pareto-style concentration is real in some healthcare data, for example complaints against doctors.

### Cited Findings
- Price's law (from Derek de Solla Price, *Little Science, Big Science*, 1963) says that roughly √N of N authors produce half of all publications. Nicholls (1988), "Price's square root law: Empirical validity and relation to Lotka's law," *Information Processing & Management* 24(4):469–477, treated it as a hypothesis and tested it against empirical and simulated author-productivity distributions: "the results do not support the square root hypothesis." Nicholls traced the failure to Price relying on Lotka's law as a strict inverse-square law rather than a generalized model with variable parameters [abstract] — [IPM 1988 record (Webis IR anthology)](https://ir.webis.de/anthology/1988.ipm_journal-ir0anthology0volumeA24A4.7); [datalearner record](https://datalearner.com/academic/journal-papers/0306-4573/volumes-and-issues/82/paper-detail/90230)
- Glänzel & Schubert (1985, *Scientometrics* 7) gave an exact formulation (the "Price distribution") and reported that "no empirical support of applicability of Price distribution as a model for publication productivity could be found" [excerpt] — [Price's law summary (Wikipedia mirror)](https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Price's_law); [Wikipedia](https://en.wikipedia.org/wiki/Price%27s_law)
- Wikipedia's summary says multiple studies across disciplines have found real publication distributions **more skewed** than Price's law predicts, and that Lotka's law fits better [excerpt] — [Wikipedia: Price's law](https://en.wikipedia.org/wiki/Price%27s_law)
- On the citation: the critique the assignment calls "Allison et al. 1982" appears to be **Allison, Price, Griffith, Moravcsik & Stewart (1976)**, "Lotka's Law: A Problem in Its Interpretation and Application," *Social Studies of Science* 6:269–276, with Price himself as a co-author. One review says Price's law is "too simple," as Allison et al. (1976) and Nicholls (1988) had already shown. No Allison 1982 paper on Price's law was found [excerpt] — [A Review of Theory and Practice in Scientometrics (arXiv 1501.05462)](https://arxiv.org/pdf/1501.05462)
- Lotka's law (Lotka 1926) was the first scientometric law: the number of authors with n papers falls roughly as 1/n². It "is valid only on the average since the exponent in the denominator is not necessarily equal to two" [excerpt] — [Lotka's Inverse Square Law of Scientific Productivity: Its Methods and Statistics (arXiv 1601.04950)](https://arxiv.org/pdf/1601.04950)
- A 2026 analysis of sustainability science estimated a Lotka exponent of α = 3.42, much steeper than 2, and concluded that the inverse-square law "should not be interpreted as a universal regularity." Field tests disagree: Lotka's law was not applicable to nutrition research in Bangladesh but was confirmed in AI publications [excerpt] — [Revisiting Lotka's law (Chalmers 2026)](https://research.chalmers.se/en/publication/552701); [Testing Lotka's Law in AI publications (arXiv 2102.09182)](https://arxiv.org/pdf/2102.09182)
- The Pareto principle is often described in bibliometrics as close to Lotka's work (for example, 80% of citations go to a core of 20% of journal titles) [excerpt] — [Knowledge epidemics… (arXiv 1201.0676)](https://arxiv.org/pdf/1201.0676)
- **Healthcare Pareto example:** Bismark et al. 2013, *BMJ Quality & Safety* 22(7):532–540: 3% of Australia's medical workforce accounted for 49% of patient complaints, and 1% accounted for about a quarter. The sample was 18,907 complaints against 11,148 doctors. Doctors with 3 or more prior complaints were at high risk of further complaints, with more than 80% risk per press coverage. The accompanying editorial (Paterson) cautioned that this pattern is unlikely to apply as dramatically to other safety problems [abstract] — [BMJ QS abstract](https://qualitysafety.bmj.com/content/22/7/532.abstract); [PSNet summary](https://psnet.ahrq.gov/issue/identification-doctors-risk-recurrent-complaints-national-study-healthcare-complaints); [MedicalXpress](https://medicalxpress.com/news/2013-04-patient-complaints-australia-percent-doctors.pdf)

### Inferences
- Do not hard-code "Price's law" as a target or a natural law in the system. Use the **top-√N share** (the share of total load held by the √N most-loaded staff) as a descriptive concentration index. A department where √N people hold 50% or more of the load is highly concentrated by any standard.
- In organizations, concentration in *output* (publications) is not the same as concentration in *load or responsibility*. A hospital system should measure assigned load (patients, acuity points, on-call hours, committee or administrative duties) separately from outcomes.
- The Bismark result shows that concentration statistics can also flag *risk* (a small group generating most complaints), not just overload. The same Lorenz/Pareto tools apply.

### Gaps
- No peer-reviewed test of Price's law on employee output or workload inside firms or hospitals was found. Popular claims (for example in leadership blogs such as [thinkinsights.net](https://thinkinsights.net/leadership/prices-law)) are unsupported by empirical studies I could locate.
- Could not read Price (1963) or the Allison et al. paper directly, because en.wikipedia.org was blocked and no full text was available.
- No rigorous workplace evidence for a literal 80/20 split in employee output was found.

## 2. Performance distributions: power law vs normal, and implications for evening out

### Takeaway
O'Boyle & Aguinis (2012) argued that individual performance is heavy-tailed (Paretian), not normal. Beck, Beatty & Sackett (2014) showed that much of that skew comes from *how performance is measured* (output counts and award-type measures versus behaviour-based ratings): with behaviour-based measures, distributions look much closer to normal. For a hospital, this means skewed *outcome* counts do not imply that a few people are inherently far more capable. *Load* can and should be balanced, while true expertise differences are recognized explicitly.

### Cited Findings
- O'Boyle & Aguinis (2012), "The best and the rest: Revisiting the norm of normality of individual performance," *Personnel Psychology*, argued that performance follows a Paretian (power-law) rather than normal distribution. It won the journal's 2012 Best Article Award [excerpt] — [Aguinis PDF](https://www.hermanaguinis.com/pdf/PPsych2012.pdf); [Bohrium record](https://www.bohrium.com/paper-details/the-best-and-the-rest-revisiting-the-norm-of-normality-of-individual-performance/813329403932049409-7200); [Improbable Research summary](https://improbable.com/2013/10/15/the-abnormality-of-normality/)
  - Note: the widely quoted sample sizes (198 samples, about 633,000 researchers, entertainers, politicians and athletes) could not be verified because the PDF host was blocked. Treat them as unverified.
- Beck, Beatty & Sackett (2014), "On the Distribution of Job Performance: The Role of Measurement Characteristics in Observed Departures from Normality," *Personnel Psychology* 67:531–566. They argued that the extreme non-normality may result from measurement characteristics, mainly output- or count-based versus behaviour-based measures. They set criteria a measure must meet before supporting inferences about the performance distribution (it must reflect behaviour, aggregate multiple behaviours, and so on; secondary sources say 7 criteria). With behaviour-based measures, performance was much closer to normal [excerpt] — [Beck et al. PDF (gwern)](https://www.Gwern.net/doc/economics/2013-beck.pdf); [Marritt commentary](https://andrewmarritt.substack.com/p/the-performance-distribution-in-your-organisation-is-not-the-one-you-think-it-is)
- Spain et al. (2017) argued there is "little evidence" these variables follow a power law specifically, because the O'Boyle & Aguinis tests were "significant, but not critical," and the authors did not address the generating mechanisms of normal versus Pareto distributions [excerpt] — [Spain et al. 2017 PDF (gwern)](https://www.Gwern.net/doc/statistics/order/2017-spain.pdf)
- Aguinis & O'Boyle (2014, *Personnel Psychology*), "Star performers in twenty-first century organizations," continued the power-law argument [excerpt] — [Aguinis PDF](https://www.hermanaguinis.com/pdf/PPsych2014.pdf)
- Aguinis & Bradley (2015), "The secret sauce for organizational success: Managing and producing star performers," *Organizational Dynamics* 44(3):161–168. Its recommendations:
  - Forced bell-curve ratings rate several stars as "average," which can demoralize them.
  - Use stars in teams and rotate them in and out of teams.
  - Have stars train and develop others.
  - Small improvements in stars can matter more than raising everyone [excerpt from press coverage] — [ScienceDaily](https://sciencedaily.com/releases/2015/11/151102100220.htm); [Aguinis PDF](https://www.hermanaguinis.com/pdf/OrgDynamics2015.pdf); [EurekAlert](https://www.eurekalert.org/news-releases/525401)

### Inferences
- Whether "evening out" is achievable depends on the target. Behaviour-based contribution and *load* (hours, patients, acuity, on-call, responsibilities) can be balanced. Raw output counts will stay skewed partly by construction, as Beck et al. argue.
- Whether it is desirable: the star-performer view argues against forcing equal *ratings*, but it also implies that stars are a single-point-of-failure and burnout risk (see Section 3). A sound design pairs balanced *load* with transparent recognition of expertise and with stars' teaching role (Aguinis & Bradley).
- The system should prefer behaviour- or exposure-based workload metrics (acuity-weighted patient-hours, duty hours) over output counts when judging fairness of distribution.

### Gaps
- Could not verify O'Boyle & Aguinis sample sizes or the full text of Beck et al. (2014). Their criteria list is from secondary summaries.
- No study found that tests performance distributions specifically among nurses or hospital physicians.

## 3. Collaborative overload, extra-milers, invisible work and gender, hero culture

### Takeaway
Collaborative and "helping" work concentrates sharply in a few people (3–5% of employees give 20–35% of value-added collaborations). These "extra-milers" show higher stress, burnout and turnover. Non-promotable tasks fall disproportionately on women, mainly because they are *asked* more. The recommended fix is to stop allocating such tasks by volunteering and to make collaborative load visible and tracked.

### Cited Findings
- Cross, Rebele & Grant, "Collaborative Overload," HBR Jan–Feb 2016: time spent in collaborative activities has risen 50% or more over two decades. "In most cases, 20% to 35% of value-added collaborations come from only 3% to 5% of employees." The data covers more than 300 organizations [excerpt] — [HBR reprint PDF (U. Michigan)](https://www.pathology.med.umich.edu/static/apps/cms/news/739/Collaboration_Grant.HBR2016.PDF); [Wharton Executive Education](https://executive.wharton.upenn.edu/organizational-collaboration.html)
- Stress, burnout and turnover are higher among these helpers or "extra-milers." Leaders rated by colleagues as the most in-demand collaborators had the *lowest* engagement and career satisfaction (a study of 20 organizations). Collaborative overload is the point where a person becomes an unintended bottleneck [excerpt] — [Wharton](https://executive.wharton.upenn.edu/organizational-collaboration.html); [UVA Q&A with Cross](https://archive.news.virginia.edu/content/qa-how-much-workplace-collaboration-too-much/); [Inc.](https://www.inc.com/ilan-mochari/collaboration-burnout-teams-star-employees.html)
- Performance reviews still mostly measure individual achievement, so collaboration goes unrewarded. The authors suggest tracking collaborative "assists" like sports teams do, mapping supply and demand for collaboration, and redistributing it [excerpt] — [Wharton Knowledge](https://knowledge.wharton.upenn.edu/article/much-togetherness-downside-workplace-collaboration); [Wharton](https://executive.wharton.upenn.edu/organizational-collaboration.html)
- Gender: women "often end up with the lion's share" of collaborative work and are expected to be helpful and communal with less recognition [excerpt; secondary reporting] — [Fortune](https://fortune.com/2015/12/23/collaboration-work-women); [Wharton](https://executive.wharton.upenn.edu/organizational-collaboration.html)
- A 2025 Physician Leaders article by Cross, Taylor & Zehner applies the collaboration-without-burnout work to physician leaders (network analysis, then interviews with 200 efficient collaborators, 100 men and 100 women) [excerpt] — [AAPL: Collaboration without burnout](https://www.physicianleaders.org/articles/collaboration-without-burnout)
- Babcock, Recalde, Vesterlund & Weingart (2017), "Gender Differences in Accepting and Receiving Requests for Tasks with Low Promotability," *AER* 107(3):714–47:
  - In lab experiments, women were about 50% more likely than men to volunteer for a non-promotable task, and the gap disappeared in single-sex groups.
  - Both men and women were about 12 percentage points more likely to *ask* women than men.
  - The authors recommend moving away from volunteer-based assignment of such tasks [abstract/excerpt] — [Paper PDF (Pitt)](https://sites.pitt.edu/~vester/aer_promotability.pdf); [AEA Research Highlight](https://www.aeaweb.org/research/women-men-promotable-task-differences); [RePEc](https://econpapers.repec.org/RePEc:aea:aecrev:v:107:y:2017:i:3:p:714-47); [Harvard Gender Action Portal](https://gap.hks.harvard.edu/breaking-glass-ceiling-%E2%80%9Cno%E2%80%9D-gender-differences-declining-requests-non%E2%80%90promotable-tasks)

### Inferences
- A hospital system should log non-clinical, non-promotable duties: committee work, teaching, incident reviews, rota coordination, covering absent colleagues, mentoring new staff. Without that log, Gini or CV computed on clinical load alone will miss the "extra-miler" concentration.
- Assigning such duties by rotation or algorithm, rather than by volunteering or ad-hoc "asks," directly addresses the Babcock mechanism.
- Hero culture means relying on the same few people who always step up. It shows up in data as persistently high top-√N or top-10% shares of extra shifts and cover requests. The system can flag this.

### Gaps
- Did not find peer-reviewed quantitative data on "hero culture" in hospitals, or published gender breakdowns from the HBR study (those are secondary reporting only).
- Did not find the original HBR article's methodology details. The 300-organization figure comes from Wharton's summary.

## 4. Social loafing and free-riding: mechanisms and remedies

### Takeaway
Social loafing (less individual effort when contributions are pooled and unidentifiable) is robust and moderate in size across 78 studies. It shrinks when individual contributions are identifiable or evaluable, the task is meaningful, coworkers are expected to perform, and the group is small and valued. The *flip side* of loafing is that the remaining effort falls on conscientious members, which is one cause of concentration.

### Cited Findings
- Ringelmann's rope-pulling experiments (late 1800s, summarized by Moede in 1927) found that individual output fell as group size rose (the "Ringelmann effect") [excerpt] — [Latané et al. 1979 PDF](https://is.muni.cz/el/phil/jaro2020/PSX_512/um/Latane_et_al_1979_social_loafing.pdf); [Wikipedia: Ringelmann effect](https://Www.Wikipedia.org/wiki/Ringelmann_effect)
- Latané, Williams & Harkins (1979), "Many hands make light the work," *JPSP* 37(6):822–832, coined "social loafing." They used shouting and clapping tasks, and the decline was attributed to reduced motivation, not only coordination loss [excerpt] — [ProQuest record](https://www.proquest.com/docview/614272188); [PDF](https://is.muni.cz/el/phil/jaro2020/PSX_512/um/Latane_et_al_1979_social_loafing.pdf)
- Karau & Williams (1993), "Social loafing: A meta-analytic review and theoretical integration," *JPSP* 65(4):681–706, a meta-analysis of 78 studies. The effect is "moderate in magnitude and generalizable across tasks and subject populations." Moderators include evaluation potential (identifiability), task valence or meaningfulness, expectations of coworker performance, and group size, and culture also had a strong influence. They proposed the Collective Effort Model: people work hard collectively when they expect their effort to matter for outcomes they value [excerpt] — [Typeset PDF](https://typeset.io/pdf/social-loafing-a-meta-analytic-review-and-theoretical-22g4ic0jro.pdf); [UP library record](https://tuklas.up.edu.ph/Record/UP-1685594773862003066/Description); [Wikipedia: Social loafing](https://en.wikipedia.org/wiki/Social_loafing)

### Inferences
- Design levers for the system:
  - Named individual ownership of each task or patient (identifiability).
  - Visible per-person contribution dashboards (evaluation potential).
  - Small team units.
  - Linking tasks to patient outcomes (task meaningfulness).
- Make individual contributions *visible* in a non-punitive way. Otherwise the system that reduces loafing can also be used to shame people.

### Gaps
- Did not find specific peer-reviewed studies of free-riding in hospital clinical teams within the search budget. This topic needs a dedicated PubMed search ("social loafing nursing," "free riding interprofessional team").

## 5. Workload inequality in healthcare: nurses and physicians

### Takeaway
Evidence clearly links *higher* patient load to burnout and adverse outcomes. Evidence that *uneven distribution within a unit or shift* causes harm is thin: it is mostly quality-improvement projects showing that acuity-based tools reduce assignment variance and perceived burden. Formal optimization of nurse–patient assignment for balance is an active operations-research area.

### Cited Findings
- Each additional patient per nurse was associated with 23% higher odds of burnout (OR 1.23, 95% CI 1.13–1.34). The study was cross-sectional, so it cannot show causation [excerpt] — [PMC11091319: Nurse staffing, work hours, mandatory overtime, and turnover…](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11091319/)
- Unfavourable nurse staffing is associated with preventable adverse outcomes, including higher mortality and complications. An integrative review covers workload and nurse health, burnout, patient safety and quality of care in primary care [excerpt] — [PMC7151231](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7151231/)
- A doctoral quality-improvement project (SJSU) measured nurse **assignment equity as the coefficient of variation (CV) of acuity-based workload scores** and paired it with NASA-TLX perceived workload. Acuity-informed decision support plus charge-nurse education improved equity and reduced perceived burden. It was single-site, small and short [excerpt; full text not accessible] — [SJSU ScholarWorks etd_doctoral/203](https://scholarworks.sjsu.edu/etd_doctoral/203)
- A Cone Health Lean project ("level-loading") used a work-intensity tool and computed each nurse's assignment variance from the unit average. A related practice report found a 34% increase in nurse satisfaction with workload distribution over 12 weeks [excerpt] — [American Nurse: Level-loading nurse assignments](https://www.myamericannurse.com/level-loading-nurse-assignments-based-on-the-work-intensity/); [American Nurse: Equitable nurse-patient assignments using a workload tool](https://www.myamericannurse.com/what-works-equitable-nurse-patient-assignments-using-a-workload-tool/)
- A 2025 *Service Science* (INFORMS) paper on a surgical ward used data-driven inverse optimization to balance nurse workload in start-of-shift nurse–patient assignment. Workload was modelled from assigned patients, travel distance and direct-care time [excerpt] — [INFORMS Service Science 2025](https://pubsonline.informs.org/doi/10.1287/serv.2025.0138)
- Acuity-based assessment is promoted as a way to balance assignments [excerpt; vendor content, treat cautiously] — [Wolters Kluwer](https://www.wolterskluwer.com/en-ca/expert-insights/better-acuity-assessment-helps-balance-nursepatient-assignments)
- Physicians: burnout varies widely *between* specialties. AMA attributes this to workload, administrative burden and staffing support. A Japanese study grouped departments by weekly hours and found the lowest burnout in outpatient and laboratory departments [excerpt] — [AMA](https://www.ama-assn.org/practice-management/physician-health/these-9-physician-specialties-report-highest-burnout-rates); [PMC8827231](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8827231/)
- In home care, nurses described fairness as including the distribution of case complexity, so that no nurse consistently manages the most demanding clients [excerpt] — [HealthManagement.org](https://healthmanagement.org/c/hospital/news/ai-powered-nurse-scheduling-for-balance-and-transparency)

### Inferences
- For nurses, the strongest practical precedent is the **CV of acuity-weighted workload across nurses on a shift**. It should be computed on acuity points, not patient counts.
- Because within-unit inequality has a weak outcome-evidence base, the system should present balance metrics as *fairness and burnout-risk* indicators, not as proven patient-safety predictors.

### Gaps
- No study found that links *within-shift* assignment variance (CV, spread) to patient outcomes such as falls, medication errors or mortality.
- No study found on *within-department* physician workload inequality (panel size, call burden) and burnout. Suggested PubMed queries: "call burden distribution," "panel size variation physicians," "intra-specialty workload."
- The SJSU project's actual CV values could not be retrieved because the host was blocked.

## 6. Metrics for workload and responsibility inequality

### Takeaway
No published healthcare threshold for a "fair" within-team workload Gini was found. Gini in nursing literature is used for *geographic* workforce distribution. Within units, published precedents use CV or variance of acuity scores, and rostering research uses **min-max** (protect the worst-off person) objectives. A hospital system should therefore report a small set of complementary indices and set local thresholds from baseline data.

### Cited Findings
- Gini in nursing workforce studies is geographic. Examples: a world Gini of 0.667 for the distribution of nurses (2023), and a regional Albanian Gini of 0.0228 [excerpt] — [PMC10161512: Distribution of nursing workforce in the world using Gini coefficient](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10161512/); [PMC11857912: Albania](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11857912/); see also [PMC8898534: 58 countries](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8898534/), [PMC12300565: Italy](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12300565/), [PMC11846548: Jiangxi](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11846548/)
- Within-unit assignment equity has been measured with the CV of acuity workload scores (SJSU QI) and per-nurse deviation from the unit average (Cone Health) [excerpt] — [SJSU](https://scholarworks.sjsu.edu/etd_doctoral/203); [American Nurse](https://www.myamericannurse.com/level-loading-nurse-assignments-based-on-the-work-intensity/)
- Nurse rostering fairness research:
  - Standard summed-penalty objectives let one nurse's very bad roster be "compensated" by another's good roster.
  - Smet et al. propose fairness objectives turning the problem into a **min-max** formulation, which gave fairer solutions.
  - Other work minimizes the workload of the most burdened worker.
  - Ouelhadj et al. call fairness of work allocation "a major human resources issue which has not been sufficiently explored."
  - Glampedakis draws on welfare economics (inequality minimization, social welfare, "poverty") [excerpt] — [Smet et al. (KU Leuven)](https://lirias.kuleuven.be/retrieve/176620); [Fairness in nurse rostering (Portsmouth)](https://researchportal.port.ac.uk/en/publications/fairness-in-nurse-rostering/); [Nottingham PDF](https://people.cs.nott.ac.uk/pszeo/docs/publications/fairnessNurseRosteringCoop.pdf); [CORE PDF](https://core.ac.uk/download/195277822.pdf)
- Concentration-style metrics in healthcare data: top-3% share = 49% and top-1% share ≈ 25% of complaints (Bismark 2013). This shows the "top-k% share" form is already used in BMJ QS–level work [abstract] — [BMJ QS](https://qualitysafety.bmj.com/content/22/7/532.abstract)
- The collaboration-concentration benchmark has the same form: the top 3–5% of employees provide 20–35% of value-added collaborations [excerpt] — [HBR reprint](https://www.pathology.med.umich.edu/static/apps/cms/news/739/Collaboration_Grant.HBR2016.PDF)

### Inferences
These are proposed metric definitions for the system. They are design inferences, not published standards.
- **Gini (0 = equal, 1 = one person holds everything):**
  - Formula: G = Σᵢ Σⱼ |xᵢ − xⱼ| / (2 n² μ).
  - Plot with a Lorenz curve per unit per period (week or month), computed on acuity-weighted load, duty hours, on-call hours, and non-clinical duties separately.
  - Small-n caveat: with n under about 10, use the bias-corrected n/(n−1)·G.
- **Coefficient of variation:** CV = σ/μ. This has a direct nursing precedent (SJSU).
- **Max/min ratio and max/mean ratio:** easy to explain. Max/mean aligns with the min-max fairness objective from rostering research.
- **Top-√N share (Price index):** share of total load held by the ⌈√N⌉ most-loaded staff.
  - With equal load it equals 1/√N. For example, with N = 25 it is 5/25 = 20%. Price's "law" would predict 50%.
  - Report it as a ratio to the equal-share baseline, (top-√N share)/(1/√N), so units of different size are comparable.
- **Top-10% share of overtime, extra shifts and cover requests:** with equal load it is about 10%. A value of 30% or more mirrors the 3–5%/20–35% collaborative-overload pattern and should flag "extra-miler" risk.
- **Persistence:** the same individuals in the top decile for k of the last m periods. This distinguishes structural concentration (hero culture) from random fluctuation.
- **Thresholds:** none published for within-team workload. One option is to borrow income-inequality conventions (Gini below 0.2 low, 0.2–0.3 moderate, above 0.3 high) only as provisional starting points, and calibrate against local baseline and against burnout or turnover data.
- **Responsibility vs load:** track accountable-owner counts separately (for example, number of patients or cases where person X is the named responsible clinician, or committee chairs held). Responsibility can concentrate even when hours look balanced.

### Gaps
- No published Gini of *individual nurse workload within a ward*, and no published threshold for fair within-team workload inequality.
- No physician on-call equity metric (Gini or otherwise) found in the search budget.
- Did not verify whether the rostering literature uses Gini explicitly. It mainly uses min-max and balance constraints.
