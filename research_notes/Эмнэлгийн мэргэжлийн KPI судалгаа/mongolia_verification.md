# Verifying Mongolian legal and statistical sources: hospital quality indicators and staff performance evaluation (checked 2026-12-01)

> **Read this first: what could and could not be fetched in this session**
> - **hdc.gov.mn: PDFs fetched in full.** The HDC HTML pages (e.g. `/page/116/`, `/page/91/`) are a JavaScript app. A plain fetch returns only the header and footer, with no document list. Public PDFs under `hdc.gov.mn/media/files/...` downloaded and were read in full: the Health Indicators 2024 yearbook (EN and two MN editions) and the quality-and-safety plan presentation.
> - **legalinfo.mn and www.legalinfo.mn: NOT fetched.** The proxy opens a tunnel, but the site's TLS certificate chain is incomplete. The leaf `*.legalinfo.mn` is issued by "RapidSSL G5 TLS RSA4096 SHA384 2022 CA1" (valid 2026-11-26 to 2027-06-12), and the site does not send that intermediate CA. curl therefore fails with "unable to get local issuer certificate". The intermediate's download host (`cacerts.digicert.com`) is not allowed, and the WebFetch tool still gets DNS ENOTFOUND for legalinfo.mn. TLS verification was **not** disabled. **Result: no legalinfo.mn text was read, so no article numbers from laws or resolutions can be confirmed.** Fix: allow `cacerts.digicert.com`, or supply the RapidSSL G5 intermediate certificate.
> - **nccd.gov.mn: NOT fetched.** It answers with a 301 redirect to `www.nccd.gov.mn`, which the proxy refuses (403 / not resolvable).
> - moh.gov.mn, emd.gov.mn and nczd.gov.mn are not on the allowlist and were not tried.
> - Where this file reports something from **search-engine excerpts or AI search summaries**, it is labelled **[EXCERPT – unverified]**. Labelled **[VERIFIED]** means the text was read in a fully downloaded document.

---

## Q1. Minister's order А/346 (2022-07-01): what is it, and does it list hospital quality indicators?

### Takeaway
**Still unverified.** The А/346 text could not be retrieved: legalinfo has the TLS problem, the HDC page is JS-only, the NCCD report redirects to a blocked host, and a search for "А/346" found no copy of the order or its annex. The confirmed, fully readable related document is a different order: **Minister's order А/566 of 2019-12-12**, "Эрүүл мэндийн тусламж, үйлчилгээний чанарыг сайжруулах зарим арга хэмжээний тухай". Its annexes govern incident reporting, risk registers, quality-and-safety improvement plans, peer review and the duties of quality staff. It is not an indicator list.

### Cited Findings
- **А/566 replaced order 437 (2013) [VERIFIED].** The HDC presentation "Эрүүл мэндийн тусламж, үйлчилгээний чанар, аюулгүй байдлыг сайжруулах төлөвлөгөө боловсруулах, үнэлэх, тайлагнах заавар" says the 2013 order No. 437 ("Хөтөлбөрийн загвар шинэчлэн батлах тухай") is "ХҮЧИНГҮЙ БОЛСОН ТУШААЛ". The order now in force is "Эрүүл мэндийн сайдын 2019 оны 12 дугаар сарын 12-ны 'Эрүүл мэндийн тусламж, үйлчилгээний чанарыг сайжруулах зарим арга хэмжээний тухай' А/566 дугаар тушаал" — [HDC, chabtuluvluguu-bolovsruulax.pdf](https://www.hdc.gov.mn/media/files/chabtuluvluguu-bolovsruulax.pdf)
- **Annexes of А/566, as listed in the same presentation [VERIFIED]:**
  - Хавсралт 1: "Эрүүл мэндийн тусламж үйлчилгээтэй холбоотой үүссэн тохиолдлыг бүртгэх, хариу арга хэмжээ авах, мэдээлэх хуудас" (adverse-event report form)
  - Хавсралт 2: "Эрүүл мэндийн тусламж үйлчилгээний эрсдлийг бүртгэх, хариу арга хэмжээ авах заавар" (risk register)
  - Хавсралт 3: "…чанар, аюулгүй байдлыг сайжруулах төлөвлөгөө боловсруулах, үнэлэх, тайлагнах заавар" (quality and safety plan)
  - Хавсралт 4: "Эрүүл мэндийн байгууллагын ижил мэргэжилтний үнэлгээ хийх нийтлэг заавар" (peer review)
  - Хавсралт 5: duties of the quality and safety specialist at aimag/capital health departments and HDC
  - Хавсралт 6: "ЭМБ-ын Эрүүл мэндийн тусламж үйлчилгээний чанар, аюулгүй байдлын албаны ажилтнуудын чиг үүрэг"

  — [HDC presentation](https://www.hdc.gov.mn/media/files/chabtuluvluguu-bolovsruulax.pdf)
- **Scope and approval chain under Annex 3 [VERIFIED].** Order 437 covered only accredited facilities. Annex 3 of А/566 applies to **all** health facilities:
  - In accredited facilities, the plan is approved by management or the **удирдах зөвлөл** (board), reviewed by the aimag/capital health department and validated by HDC.
  - In non-accredited facilities, the director approves the plan after the aimag/capital health department reviews it.
  - Accredited facilities must add the expert team's recommendations to the plan within **45–60 days** of the accreditation decision.
  - Indicators should use quantitative and qualitative measures defined by the level to be reached: "Шалгуур үзүүлэлтийг хүрэх түвшингээр тоон ба чанарын үзүүлэлтийг ашиглан…"

  — [HDC presentation](https://www.hdc.gov.mn/media/files/chabtuluvluguu-bolovsruulax.pdf)
- **National quality-type indicator HDC actually publishes [VERIFIED].** The 2024 yearbook reports a "Дуудлагын чанарын үзүүлэлт" (ambulance call quality indicator) of **71.7%**, down 5.5 points from **77.2%** the year before: "Дуудлагын чанарын үзүүлэлтийг тооцвол 71.7% хүрсэн нь өмнөх оны дуудлагын чанарын үзүүлэлт (77.2%)-ээс 5.5%-иар буурсан байна." It also reports "хоног болоогүй нас баралт" (deaths within 24 hours of admission) by facility level. Specialized/central hospitals had **17.0%** in 2024 (337 of 1,980 deaths) — [HDC Эрүүл мэндийн үзүүлэлт 2024 (MN)](https://hdc.gov.mn/media/files/emu2024.pdf); [HDC Health Indicators 2024 (EN)](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)
- **Other orders cited in the 2024 yearbook [VERIFIED].** These show the citation format is "Эрүүл мэндийн сайдын [он] оны А/[№] дугаар тушаал": А/540 (2019, soum health centres), А/147 (2016, primary care), А/528 (2022, communicable disease control), А/198 (2023, transplantation). **А/346 is not cited anywhere in the 2024 yearbook** (searched both MN editions and the EN edition) — [HDC ЭМҮ 2024](https://hdc.gov.mn/media/files/emu2024.pdf); [HDC ЭМҮ 2024, 2025-07-04 edition](https://hdc.gov.mn/media/files/2025%20uzuulelt-2025-07-04.pdf)
- **Search for А/346 [EXCERPT].** A targeted search ("А/346" + 2022 + чанарын үзүүлэлт + хавсралт) returned no copy of the order. It returned the MoH 2022 performance-plan monitoring report, which mentions А/566 but not А/346. One legalinfo ID surfaced ([lawId=16530818499541](https://legalinfo.mn/mn/detail?lawId=16530818499541)), but it could not be opened to check whether it is А/346 — [MoH ГТ ХШҮ 2022](https://www.moh.gov.mn/uploads/userfiles/files/MOH_GT_KhShU_2022.pdf)

### Inferences
- The two earlier descriptions of А/346 come from search excerpts only: HDC calls it the common M&E procedure, NCCD says it renewed the quality indicators. Both may be true if the indicator list is an annex. This is **not confirmed**.
- For a hospital KPI design, the safest verified anchors are:
  - А/566 (2019): incident reporting, risk register, annual quality and safety plan with measurable indicators, peer review, a quality and safety unit;
  - the HDC yearbook's standard utilisation and outcome indicators (Q7).

### Gaps
- The А/346 text, its annex indicator list, any formulas and any per-level indicator sets (aimag, district, specialized) remain **unverified**. Next step: open legalinfo once its intermediate cert can be fetched, or open moh.gov.mn/laws, or the NCCD 2024 report via www.nccd.gov.mn.
- Whether А/566 has been amended since 2019 was not checked.

---

## Q2. Current procedure for evaluating health workers' performance and paying bonuses; the 10–15% vs 60% conflict

### Takeaway
**Not resolved with fetched text.** Search excerpts now point to three different figures:
- **10–15%** of base salary, quarterly: Government resolution dated 2019-01-09 (copy on nczd.gov.mn).
- **10–20%**, calculated monthly and paid quarterly: the AI summary of the legalinfo health-worker bonus procedure.
- **Up to 50%** of monthly base salary: the quarterly performance bonus cap for **civil servants** under Government Resolution No. 5 of 2019, amended by No. 442 of 2023.

The **60%** figure was **not found** in any official text. It comes only from one media article and most likely describes one hospital's own revenue-funded bonus, not a national rate. The 2012 health-worker procedure (Resolution No. 150) is marked on legalinfo as repealed by **Resolution No. 382 of 2018**.

### Cited Findings
- **2012 procedure repealed [EXCERPT – unverified].** The legalinfo record title reads "ЭРҮҮЛ МЭНДИЙН АЖИЛТАНД НЭМЭГДЭЛ, МӨНГӨН УРАМШИЛ ОЛГОХ ЖУРАМ (Засгийн газрын 2018 оны 382 дугаар тогтоолоор хүчингүй болсонд тооцсон)" — [legalinfo lawId=203021](https://legalinfo.mn/mn/detail?lawId=203021). A 2018 MoF draft-resolution explanation still described the 2012 Resolution 150 procedure as being applied — [mof.gov.mn draft, 2018](https://mof.gov.mn/files/uploads/article/%D0%A2%D3%A9%D1%80%D0%B8%D0%B9%D0%BD_%D0%B0%D0%BB%D0%B1%D0%B0%D0%BD%D1%8B_%D1%82%D1%83%D1%85%D0%B0%D0%B9_%D1%85%D1%83%D1%83%D0%BB%D0%B8%D0%B9%D0%B3_%D0%B4%D0%B0%D0%B3%D0%B0%D0%BB%D0%B4%D0%B0%D1%85_%D0%B6%D1%83%D1%80%D0%BC%D1%83%D1%83%D0%B4_20181004.pdf)
- **Current health-worker procedure [EXCERPT – unverified].** In the procedure at [legalinfo lawId=209486](https://legalinfo.mn/mn/detail?lawId=209486&showType=1), staff of state-owned facilities receive a cash bonus based on work results and performance, and private facilities may apply the same procedure. Results are rated "бүрэн хангалттай" / "хангалттай" and reviewed **quarterly**. An AI search summary gave the amount as "үндсэн цалингийн 10–20 хувиар сар бүр тооцож, улирал тутам олгоно". The earlier research saw **10–15%** in the 2019-01-09 resolution copy — [nczd.gov.mn 2019_05_GZ.pdf](https://nczd.gov.mn/Legal/Government/2018/2019_05_GZ.pdf). It is unclear whether 10–20% is a later amendment or a summariser error.
- **Who sets the criteria [EXCERPT – unverified].** The same summary says the 2019 Government resolution has the members of Government for **health and for finance** jointly approve the methodology for calculating the bonus criteria (шалгуур үзүүлэлтийг тооцох аргачлал) — [nczd.gov.mn 2019 resolution](https://nczd.gov.mn/Legal/Government/2018/2019_05_GZ.pdf)
- **Civil-servant quarterly bonus, for contrast [EXCERPT – unverified].** The annex to Government Resolution No. 5 of 2019 caps the quarterly results bonus at **50%** of the official's monthly base salary ("…сарын үндсэн цалингийн 50 хувиас хэтрэхгүй"). The provision is noted as amended by Resolution No. 442 of 2023 — legalinfo search excerpt ([legalinfo lawId=16532405058891](https://legalinfo.mn/mn/detail?lawId=16532405058891), ID not verified)
- **Legal basis in the Health Law [EXCERPT – unverified].** "Эрүүл мэндийн ажилтанд хууль тогтоомжид заасны дагуу цалин хөлсний нэмэгдэл, мөнгөн урамшуулал олгох бөгөөд тэдгээрийн төрөл, хэмжээ, олгох журмыг Засгийн газар батална." Article number not seen — [legalinfo Эрүүл мэндийн тухай](https://legalinfo.mn/mn/detail/49). A separate **"Эрүүл мэндийн ажилтны тухай хууль"** exists on the parliament draft portal (tusul). Its adoption status was not checked — [d.parliament.mn](https://d.parliament.mn/tusul/95aab62a-a469-4fe1-87e1-358e142a5fce)
- **Context for any % figure: 2026 pay rise [EXCERPT – media].** Under a Government resolution, health workers' base pay rises **30% from 2026-01-01**, then **9% at each later step in months 8–12**, toward a 3,000,000 MNT target — [gogo.mn](https://gogo.mn/r/kq9oev). Supplements are calculated from the increased salary — [ikon.mn](https://ikon.mn/n/3mrf). A **30%** supplement for TB-ward staff was also reported — [mass.mn](https://mass.mn/n/51910)
- **Where "60%" comes from [EXCERPT – media].** One media article mentions a quarterly bonus of 60% of salary "with specific criteria" — [news.zindaa.mn](https://news.zindaa.mn/4a8o). No official resolution with 60% was found in this session.

### Inferences
- The national rate for health workers is a modest percentage band (10–15% in the 2019 text, possibly 10–20% now), assessed quarterly by the unit head and discussed by staff. Larger bonuses, such as the "60%" in media or the National Dermatology Center paying at a "90% rate", most likely come from hospitals' own procedures funded by performance financing or service revenue. That would explain the conflict, but it is an inference.
- Do not apply the civil-servant 50% cap (Resolution 5/2019) to clinical health workers unless the text says so.

### Gaps
- The full text of the health-worker bonus procedure currently in force (lawId=209486), its resolution number, its exact % band and any 2023–2026 amendments are **not verified**.
- The joint health–finance criteria methodology was not found.

---

## Q3. Government Resolution No. 301 (2023): does it cover health public-service staff (төрийн үйлчилгээний албан хаагч)? Score bands

### Takeaway
**Still unverified from full text.** Every source seen, including the title, refers to **"төрийн жинхэнэ албан хаагч"** (core civil servants). Nothing seen extends it to төрийн үйлчилгээний албан хаагч, which is how most hospital clinicians and support staff are classified. Excerpts give score bands of **85–100 / 70–85 / below 70**.

### Cited Findings
- **Title and history [EXCERPT – unverified].** "Төрийн жинхэнэ албан хаагчийн гүйцэтгэлийн төлөвлөгөө боловсруулж батлах, ажлын гүйцэтгэл, үр дүн, мэргэшлийн түвшинг үнэлэх журам" (Resolution 301, 2023-08-23). It replaced Resolution 218 (2020) and was amended by Resolution 442 (2023-12-13) — [legalinfo lawId=16760243512451](https://legalinfo.mn/mn/detail?lawId=16760243512451); [burtgel.gov.mn](https://burtgel.gov.mn/post/63643)
- **Score bands [EXCERPT – unverified; carried over from earlier notes].**
  - 85–100 "маш сайн"
  - 70–85 "хэвийн"
  - below 70 "хангалтгүй"

  An unsatisfactory rating can bring a salary cut of up to 20% for up to 3 months — [burtgel.gov.mn procedure](https://burtgel.gov.mn/%D0%B0%D0%BB%D0%B1%D0%B0%D0%BD-%D1%85%D0%B0%D0%B0%D0%B3%D1%87%D0%B8%D0%B9%D0%BD-%D0%B3%D2%AF%D0%B9%D1%86%D1%8D%D1%82%D0%B3%D1%8D%D0%BB%D0%B8%D0%B9%D0%B3-%D2%AF%D0%BD%D1%8D%D0%BB%D1%8D%D1%85-%D0%B6%D1%83%D1%80%D0%B0%D0%BC-8741)
- **Health workers excerpt [EXCERPT – unverified].** Earlier excerpts say health workers' job-based performance and quarterly bonus follow a **separate** procedure set jointly by the health and finance government members — [moh.gov.mn/p/151](https://moh.gov.mn/p/151)

### Inferences
- In a public hospital, Resolution 301 most plausibly applies only to staff in core civil-service positions, such as a few administrative or managerial posts. Clinical and support staff fall under the health-worker procedure (Q2). Treat this as an inference until the scope clause is read.

### Gaps
- The scope clause (хамрах хүрээ) of Resolution 301 and the exact wording of the score bands were not read.

---

## Q4. Law on Resolving Citizens' Petitions: response deadline and article number

### Takeaway
**30 days from receipt, extendable by up to 30 more days.** This is consistent across excerpts. **No article number can be confirmed**, because the law's legalinfo page could not be fetched. One AI search summary said "Article 16". That is not verified and should not be quoted.

### Cited Findings
- **Law title [EXCERPT].** "ИРГЭДЭЭС ТӨРИЙН БАЙГУУЛЛАГА, АЛБАН ТУШААЛТАНД ГАРГАСАН ӨРГӨДӨЛ, ГОМДЛЫГ ШИЙДВЭРЛЭХ ТУХАЙ" — [legalinfo lawId=294](https://legalinfo.mn/mn/detail?lawId=294)
- **Deadline [EXCERPT – unverified].** Resolution within 30 days of receipt. The head of the organisation may extend by up to 30 days and must inform the petitioner — [legalinfo lawId=294](https://legalinfo.mn/mn/detail?lawId=294); [bpo.gov.mn guidance](https://bpo.gov.mn/content/528)
- **Proposal-type petitions [EXCERPT – conflicting].** One agency page says 60 days — [burtgel.gov.mn](http://eng.burtgel.gov.mn/urgudul-gomdol). The earlier notes' unofficial English translation said up to 90 days. This conflict is unresolved.

### Gaps
- Article numbers, and whether the law was replaced or amended after 2023, are not verified.

---

## Q5. Government Resolution No. 246 (2020), common records-management procedure: reply deadline for official letters

### Takeaway
**Not verified.** No fetched text of Resolution 246 was obtained. One agency's records-management page (sport.gov.mn) says "other" petitions are resolved within **15 days**, extendable by up to 30 days for additional study. It is unclear whether that page reflects Resolution 246 or an agency-internal rule.

### Cited Findings
- **Agency rule [EXCERPT – unverified].** "Албан бичиг хэрэг хөтлөлтийн журам": 15-day resolution, extension up to 30 days — [bnd.sport.gov.mn](https://bnd.sport.gov.mn/n/372/)
- **Resolution 246 identity [EXCERPT].** Resolution 246 of 2020-12-30 approved the "Албан хэрэг хөтлөлтийн нийтлэг журам" (from earlier notes) — likely [legalinfo lawId=16160842189561](https://legalinfo.mn/mn/detail?lawId=16160842189561), not verified

### Gaps
- No reply deadline for inter-agency official letters under Resolution 246 is confirmed.

---

## Q6. Law on Medical Care and Services and Health Law: dates, accreditation and board articles, quality indicators

### Takeaway
**Not verified from full text** (legalinfo inaccessible). The 2024 yearbook (verified) uses the Law on Medical Care and Services' definition of "medical care and services" without giving the date or article. Earlier excerpt claims stay unverified:
- accreditation is voluntary (Art. 23.1, Law on Medical Care and Services);
- accreditation is organised under Health Law Art. 22;
- performance-indicator results are a prerequisite for accreditation;
- hospital boards have 9 members (Health Law Art. 17.7, EN translation, Sept 2023).

### Cited Findings
- **Yearbook definition [VERIFIED].** The HDC yearbook quotes the Law on Medical Care Services' definition: "'Medical care and services' encompass a range of activities including diagnosis, treatment, nursing, alleviation, and rehabilitation … as defined by the Law on Medical Care Services" — [HDC Health Indicators 2024 (EN)](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)
- **Board role in quality plans [VERIFIED].** Under А/566 Annex 3, accredited facilities' quality and safety plans are approved by "тухайн эрүүл мэндийн байгууллагын удирдлага, удирдах зөвлөл". This confirms boards have a formal role in quality governance — [HDC presentation](https://www.hdc.gov.mn/media/files/chabtuluvluguu-bolovsruulax.pdf)

### Gaps
- Adoption and amendment dates, and the accreditation, board and indicator article numbers of both laws, are not verified. Earlier excerpt-based items: [legalinfo 11929](https://legalinfo.mn/mn/detail/11929); [legalinfo 49](https://legalinfo.mn/mn/detail/49); [EN Health Law](https://legalinfo.mn/en/edtl/16959925340931).

---

## Q7. HDC Health Indicators 2024: bed occupancy, ALOS, bed turnover, doctor and nurse counts, maternal and neonatal mortality [all VERIFIED]

### Takeaway
National figures for 2024:
- bed occupancy **64.1%** (234.6 bed-days per bed)
- ALOS **6.8 days**
- bed turnover **34.7**
- **113.5** persons per bed
- **15,973 physicians** and **15,152 nurses**
- maternal mortality **22.5 per 100,000** live births (13 deaths)
- neonatal mortality **7.5 per 1,000**; infant **12.2**; under-5 **15.2**

### Cited Findings
- **National bed-use table, 2023 → 2024.** The yearbook annex table ("Bed occupancy rate / Percentage occupancy / Bed turnover rate / Persons per hospital beds / Average length of stay") gives these national averages:

  | Indicator | 2023 | 2024 |
  |---|---|---|
  | Bed-days used per bed | 242.7 | 234.6 |
  | Occupancy % | 66.5 | 64.1 |
  | Bed turnover | 35.6 | 34.7 |
  | Persons per bed | 114.9 | 113.5 |
  | ALOS (days) | 6.8 | 6.8 |

  — [HDC Health Indicators 2024 (EN), annex table](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)
- **Occupancy by facility type, MN text quoted.** "Улсын хэмжээнд 2024 онд хэвтүүлэн эмчлэх тусламж үйлчилгээний ор ашиглалтын хувь улсын дундаж 64.1, эрүүл мэндийн байгууллагын төрлөөр авч үзвэл төрөлжсөн мэргэшлийн эмнэлэгт 78.9, аймгийн нэгдсэн эмнэлэгт 71.9, Бүсийн оношилгоо эмчилгээний төвд 66.3, Улаанбаатар хотын дүүргийн нэгдсэн эмнэлэгт 70.2, сум тосгоны эрүүл мэндийн төвүүдэд 60.1, хувийн эмнэлгүүдэд 48.0, бусад эмнэлгүүдэд 70.1 хувь" — [HDC ЭМҮ 2024 (MN)](https://hdc.gov.mn/media/files/emu2024.pdf)
- **Internal inconsistency in the yearbook.** The facility-chapter texts give different occupancy figures from the summary paragraph above:
  - district general hospitals: **80.1%**, ALOS 6.4, 2,585 beds (8.6% of beds)
  - provincial general hospitals: **66.2%**, ALOS 7.1, 4,582 beds (15.2% of beds), 155.4 thousand admissions
  - specialized and central hospitals: 78.9%, ALOS 7.0. ICU ALOS is 26.3, TB 21.6, psychiatry 15.7.

  The report writer should cite the figure for the same breakdown it uses — [HDC Health Indicators 2024 (EN)](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)
- **Deaths within 24 hours of admission ("хоног болоогүй нас баралт").** In specialized and central hospitals in 2024, 337 of 1,980 deaths (17.0%) occurred within 24 hours of arrival. The 10-year average is 19.1% — [HDC EN](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)
- **Workforce, national table (MN, "ИХ ЭМЧ, СУВИЛАГЧ … 2023, 2024 ОН").**

  | Indicator | 2023 | 2024 |
  |---|---|---|
  | Physicians | 14,978 | 15,973 |
  | Persons per physician | 226 | 214 |
  | Nurses | 14,494 | 15,152 |
  | Persons per nurse | 233 | 226 |
  | Mid-level professionals | 24,830 | 26,215 |
  | Physician-to-nurse ratio | 1:1 | 1:1 |

  Narrative: "2024 оны байдлаар нийт 15152 сувилагч … 10 000 хүн ам тутамд 44.3 сувилагч ногдож байна." EN: "15973 doctors … 46.7 doctors per 10 000" — [HDC ЭМҮ 2024 (MN)](https://hdc.gov.mn/media/files/emu2024.pdf); [HDC EN](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)
- **Health-sector workforce and turnover, 2024.**
  - 69.7 thousand health-sector workers; 203.9 per 10,000 population; 1,692 managers (2.4%)
  - 16,974 hires
  - 13,538 exits: 57.2% voluntary resignation, 14.6% maternity/childcare leave, 13.5% transfer between facilities, 1,196 retirements (8.1%)

  — [HDC EN](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)
- **Maternal and child mortality, 2024.** "In 2024, there were 13 recorded maternal deaths, equating to a rate of 22.5 per 100 000 live births." The Vision-2050 target for 2025 was 20.0. Other 2024 rates:
  - neonatal mortality: **7.5 per 1,000** live births (2015: 10.2); neonatal deaths are 61.4% of infant deaths
  - infant mortality: **12.2**
  - under-5 mortality: **15.2**
  - skilled birth attendance: 99.9%
  - life expectancy: 71.8 years

  — [HDC EN, Table 2.1 and §2.3](https://hdc.gov.mn/media/files/health%20indicator-2024___2025-10-13%20edited%20by.pdf)

### Inferences
- These corrections apply to the earlier notes:
  - The 2024 physician count is **15,973**. The 16,093 in mongolia_context.md is a 2025 media figure.
  - The 2024 nurse count is **15,152**, not 15,099.
  - The maternal mortality ratio from HDC is **22.5** for 2024. The UN Women figure of 26.4 is for 2023.
  - National ALOS is **6.8 days**, below the median of 7 from the registry study.
- National hospital benchmarks for a KPI scorecard: occupancy about 64% overall and 70–80% in larger hospitals; ALOS about 6.8–7.1; turnover about 35 per bed per year.

### Gaps
- Hospital-acquired infection, readmission and patient-safety incident rates are not in the yearbook sections reviewed.

---

## Q8. Any HDC or MoH hospital accreditation standard listing indicators

### Takeaway
**Not found in fetched documents.** The HDC accreditation page (`/page/91/`) is rendered by JavaScript, and no standard document could be retrieved. Verified: under А/566, accredited facilities' quality plans must take in the accreditation expert team's recommendations within **45–60 days** of the decision. The old order 437 (2013) "чанарын хөгжлийн хөтөлбөр" served as the "дахин магадлан итгэмжлүүлэх үндсэн үзүүлэлт" (basic indicator for re-accreditation).

### Cited Findings
- **Verified text.** "Магадлан итгэмжлэгдсэн эрүүл мэндийн байгууллага нь магадлан итгэмжлэх шийдвэр гарснаас 45-60 хоногийн дотор шинжээчийн багийн өгсөн зөвлөмжийн дагуу хийх ажлыг нэмж тусган магадлан итгэмжлэлийн хугацаагаар хэрэгжүүлэн батлана." — [HDC presentation](https://www.hdc.gov.mn/media/files/chabtuluvluguu-bolovsruulax.pdf)
- **HDC registers.** HDC runs an incident and risk register at eburtgel.hdc.gov.mn and an open health-statistics portal at 1313.mn (search excerpt of an HDC 2024 strategy report; the file returned 404 when fetched) — [search result: hdc strategy tailan 2024.docx](https://www.hdc.gov.mn/media/files/strategy%20tailan%202024.docx)

### Gaps
- The current accreditation standard (шалгуур) document and its indicator list are not found. Earlier excerpt items (А/412, 2023-11-27, accreditation expert selection; А/459, 2023-12-22, accreditation grants) remain unverified.
