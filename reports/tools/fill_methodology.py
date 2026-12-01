# -*- coding: utf-8 -*-
"""Тооцоолуурын (дахин тооцоолсон) утгаар аргачлалын жишээ хүснэгтүүдийг бөглөнө.

python3 fill_methodology.py <calculator.xlsx> <template.md> <output.md> <recalc.py> <scratch_dir>
- Турк загварын хоёр хувилбарыг (Монголд тохируулсан / Туркийн эх) тооцоолохын тулд
  файлын хуулбарт параметр солиод recalc.py-аар дахин тооцоолно.
- Шударга загварын үр дүнг Python-оор бие даан дахин тооцоолж, Excel-тэй тулгана.
"""
import os
import shutil
import subprocess
import sys
from openpyxl import load_workbook

XLSX, TEMPLATE, OUT, RECALC, SCR = sys.argv[1:6]
EXAMPLES = [("D01", "Мэс засалч"), ("D03", "Дотрын эмч"), ("N01", "Тасгийн сувилагч"), ("M01", "Эх баригч"),
            ("L01", "Лаборант"), ("P01", "Эм зүйч"), ("F01", "Нягтлан бодогч"), ("C01", "Цэвэрлэгч"), ("C03", "Жолооч")]
GROUPS = ["Эмч", "Сувилахуй ба эмнэлзүй", "Удирдлага", "Захиргаа ба үйлчилгээ"]


def m(x):
    return "{:,.0f}".format(x)


def p1(x):
    return "{:.1f}%".format(100 * x)


def f3(x):
    return "{:.3f}".format(x)


def named(wb, nm):
    dn = wb.defined_names[nm]
    sheet, ref = list(dn.destinations)[0]
    return wb[sheet][ref.replace("$", "")]


def scenario(trset, trsub, tag):
    dst = os.path.join(SCR, "scenario_%s.xlsx" % tag)
    wb = load_workbook(XLSX)
    named(wb, "p_trset").value = trset
    named(wb, "p_trsub").value = trsub
    wb.save(dst)
    res = subprocess.run([sys.executable, RECALC, dst, "180"], capture_output=True, text=True)
    assert '"status": "success"' in res.stdout, res.stdout + res.stderr
    return load_workbook(dst, data_only=True)


def read(wb):
    t, r, s, k = wb["Тооцоо"], wb["Турк_харьцуулалт"], wb["Хураангуй"], wb["KPI_карт"]
    emp = {}
    for row in range(6, 66):
        v = [t.cell(row, c).value for c in range(1, 28)]
        if not v[0]:
            continue
        emp[v[0]] = dict(name=v[1], code=v[2], role=v[3], group=v[4], unit=v[5], base=v[6], days=v[7], share=v[8], J=v[9],
                         H=v[10], U=v[11], Rraw=v[12], Ipre=v[13], gate=v[14], I=v[15], C=v[16], stat=v[17], gain=v[18],
                         req=v[19], floor=v[20], kreq=v[21], bonus=v[22], award=v[23], total=v[24], pct=v[25])
    for row in range(17, 77):
        v = [r.cell(row, c).value for c in range(1, 30)]
        if not v[0]:
            continue
        emp[v[0]].update(dict(t_basis=v[5], t_K=v[6], t_add=v[7], t_cap=v[8], t_D=v[10], t_A=v[11], t_r=v[13], t_Ubar=v[14],
                              t_B=v[15], t_S=v[16], t_M=v[19], t_pts=v[20], t_v=v[21], t_raw=v[22], t_capm=v[23], t_hit=v[24],
                              t_redis=v[26], t_fin=v[27], t_pct=v[28]))
    grp = {}
    for row in range(7, 11):
        grp[r.cell(row, 1).value] = dict(share=r.cell(row, 2).value, sub=r.cell(row, 3).value, pts=r.cell(row, 4).value,
                                         v=r.cell(row, 5).value, excess=r.cell(row, 7).value, rate=r.cell(row, 9).value)
    summ = {}
    for row in range(16, 21):
        summ[s.cell(row, 1).value] = [s.cell(row, c).value for c in range(2, 12)]
    eq = {s.cell(row, 1).value: (s.cell(row, 3).value, s.cell(row, 4).value) for row in range(24, 30)}
    return dict(emp=emp, grp=grp, summ=summ, eq=eq, hbar=r["D3"].value, pool=r["F3"].value,
                k=named(wb, "p_k").value, fund=named(wb, "p_fund").value, RH=named(wb, "p_RH").value, Hs=named(wb, "p_H").value,
                sumreq=named(wb, "p_sumreq").value, sumfloor=named(wb, "p_sumfloor").value, fstat=named(wb, "p_fstat").value,
                fgain=named(wb, "p_fgain").value, surplus=named(wb, "p_surplus").value, gshare=named(wb, "p_gshare").value,
                paid=s["C7"].value, left=s["C9"].value)


base = read(load_workbook(XLSX, data_only=True))
orig = read(scenario(2, 0, "tr_original"))

# ---------------------------------------------------------------- independent check of the fair model
a, b, c, band, gmax = .06, .08, .06, .20, .10
sumreq = 0
for e in base["emp"].values():
    C = (a * e["H"] + b * e["U"] + c * e["I"]) / (a + b + c)
    J = e["base"] * 3 * min(1, e["days"] / 64)
    req = J * (min(band, (a + b + c) * C) + gmax * min(1, C))
    assert abs(req - e["req"]) < 0.5, (e, req)
    sumreq += req
k = min(1, (base["fund"] - base["sumfloor"]) / sumreq)
assert abs(k - base["k"]) < 1e-9
for e in base["emp"].values():
    assert abs(max(e["floor"], k * e["req"]) - e["bonus"]) < 0.5
print("fair-model independent check OK; k =", k)

# ---------------------------------------------------------------- EX_FAIR
E = base["emp"]
d = E["D01"]
out = []
out.append("Жишээ эмнэлэг: 39 ажилтан, тайлант хугацаа нь улирал (3 сар, 64 ажлын өдөр). Бүх өгөгдөл **жишээ** (зохиомол) бөгөөд тооцоолуурын анхдагч өгөгдөлтэй яг таарна.")
out.append("")
out.append("**Алхам 1. Сан ба k.**")
out.append("- Хуулийн хүрээний сан: %s₮. Санхүүгийн босго хангагдсан тул нэмэлт сан = %s₮ × %s = %s₮. Хуваарилах сан = **%s₮**."
           % (m(base["fstat"]), m(base["surplus"]), p1(base["gshare"]).replace(".0%", "%"), m(base["fgain"]), m(base["fund"])))
nfl = sum(1 for e in base["emp"].values() if e["floor"] > 0)
nbind = sum(1 for e in base["emp"].values() if e["floor"] > e["kreq"])
out.append("- Бүх ажилтны хүсэлтийн нийлбэр = %s₮. Доод хэмжээ авах эрхтэй %d ажилтанд (сарын цалин ≤1,500,000₮) тус бүр 100,000₮, нийт %s₮ нөөцөлсөн. Иймд **k = (%s − %s) ÷ %s = %s**."
           % (m(base["sumreq"]), nfl, m(base["sumfloor"]), m(base["fund"]), m(base["sumfloor"]), m(base["sumreq"]), f3(base["k"])))
out.append("- Доод хэмжээ бодитоор хэрэглэгдсэн ажилтан: %d. Эрхтэй бүх ажилтны k × хүсэлт 100,000₮-өөс их байсан тул нөөцөлсөн дүн ашиглагдаагүй. Үлдэгдэл %s₮ нь дараагийн улиралд шилжинэ." % (nbind, m(base["left"])))
out.append("- Эмнэлгийн картын жигнэсэн биелэлт R_H = %s, тиймээс **H = %s** (бүх ажилтанд ижил)." % (p1(base["RH"]), f3(base["Hs"])))
out.append("")
out.append("**Алхам 2. Мэс засалчийн (D01) нарийвчилсан тооцоо.**")
wa = load_workbook(XLSX, data_only=True)["Ажилтан"]
wk, pr = wa["G5"].value, wa["H5"].value
out.append("- Суурь = %s₮ × 3 сар × min(1, (%d ажилласан + %d хамгаалагдсан чөлөө) ÷ 64) = %s₮ × 3 × %s = **%s₮**."
           % (m(d["base"]), wk, pr, m(d["base"]), f3(d["share"]), m(d["J"])))
out.append("- Мэс заслын тасгийн U = %s. Хувийн картын R_I = %s, тиймээс I = %s." % (f3(d["U"]), p1(d["Rraw"]), f3(d["I"])))
out.append("- C = (6%%·%s + 8%%·%s + 6%%·%s) ÷ 20%% = **%s**." % (f3(d["H"]), f3(d["U"]), f3(d["I"]), f3(d["C"])))
out.append("- Хуулийн хэсэг = min(20%%, 20%% × %s) = %s. Нэмэлт хэсэг = min(10%%, 10%% × %s) = %s."
           % (f3(d["C"]), p1(d["stat"]), f3(d["C"]), p1(d["gain"])))
out.append("- Хүсэлт = %s₮ × (%s + %s) = %s₮. Урамшуулал = k × хүсэлт = %s × %s₮ = **%s₮**. Энэ нь хугацааны үндсэн цалингийн **%s**."
           % (m(d["J"]), p1(d["stat"]), p1(d["gain"]), m(d["req"]), f3(base["k"]), m(d["req"]), m(d["bonus"]), p1(d["pct"])))
out.append("")
out.append("**Алхам 3. Үндсэн мэргэжлүүдийн жишээ (шударга загвар).**")
out.append("")
out.append("| Ажилтан (жишээ) | Нэгж | Сарын үндсэн цалин ₮ | Өдрийн хувь | Суурь ₮ | H | U_j | I_i | C_i | Хуулийн хэсэг | Нэмэлт хэсэг | Хүсэлт ₮ | Урамшуулал ₮ (k×хүсэлт) | Хугацааны цалингийн % |")
out.append("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|")
for eid, lab in EXAMPLES:
    e = E[eid]
    out.append("| %s (%s) | %s | %s | %s | %s | %s | %s | %s | %s | %s | %s | %s | **%s** | %s |"
               % (lab, eid, e["unit"], m(e["base"]), p1(e["share"]), m(e["J"]), f3(e["H"]), f3(e["U"]), f3(e["I"]), f3(e["C"]),
                  p1(e["stat"]), p1(e["gain"]), m(e["req"]), m(e["bonus"]), p1(e["pct"])))
out.append("")
mx = max(E[x]["pct"] for x, _ in EXAMPLES)
mn = min(E[x]["pct"] for x, _ in EXAMPLES)
out.append("Мэс засалчаас цэвэрлэгч хүртэл урамшууллын хувь %s–%s хооронд байна. Мөнгөн дүнгийн ялгаа (%s₮ ба %s₮) нь зөвхөн үндсэн цалингийн зөрүүгээс үүссэн. Цэвэрлэгч (C01) мэс заслын тасагт хуваарилагдсан тул тасгийн U = %s-г хуваалцаж байна."
           % (p1(mn), p1(mx), m(E["D01"]["bonus"]), m(E["C01"]["bonus"]), f3(E["C01"]["U"])))
out.append("")
out.append("**Онцгой тохиолдлын жишээ (тооцоолуурт байгаа):**")
out.append("- **Эх баригч (M01), цөөн тохиолдол.** \"Хүнд цус алдалт\" үзүүлэлтэд түүний тохиолдол 24 (<30). Тиймээс өөрийн 4.2%%-ийн оронд нэгжийн утга 2.1%%-ийг хэрэглэв. Үүний үр дүнд I = %s." % f3(E["M01"]["I"]))
out.append("- **Харуул (C02), gateway.** Сахилгын шийтгэлтэй тул I = 0. H, U хэсэг хэвээр олгогдож, урамшуулал %s₮ (%s) болсон. Туркийн загварт тэр 0₮ авна."
           % (m(E["C02"]["bonus"]), p1(E["C02"]["pct"])))
out.append("- **Тогооч (C04), хувийн карт <70%%.** R_I = %s тул I = 0. Урамшуулал %s₮ (%s)." % (p1(E["C04"]["Rraw"]), m(E["C04"]["bonus"]), p1(E["C04"]["pct"])))
out.append("- **ЭЭТ-ийн сувилагч (N03), шилдэг ажилтны шагнал.** Урамшуулал %s₮ дээр шагнал %s₮ нэмэгдэв (тусдаа сан)." % (m(E["N03"]["bonus"]), m(E["N03"]["award"])))
EX_FAIR = "\n".join(out)

# ---------------------------------------------------------------- EX_TR
o = []
o.append("**Туркт тохируулсан загвар (харьцуулалт), ижил %s₮ сан.** Эмнэлгийн эмчийн дундаж H̄ = %s оноо (FTE-д). Дэд сан ба онооны үнэ:" % (m(base["pool"]), m(base["hbar"])))
o.append("")
o.append("| Дэд сан | Хувь (санал) | Дэд сан ₮ | Нийт цэвэр оноо | Онооны үнэ ₮/оноо | Таазаас хэтэрсэн ₮ | Дахин хуваарилах ₮/оноо |")
o.append("|---|---|---|---|---|---|---|")
for g in GROUPS:
    x = base["grp"][g]
    o.append("| %s | %s | %s | %s | %.2f | %s | %.2f |" % (g, p1(x["share"]), m(x["sub"]), m(x["pts"]), x["v"], m(x["excess"]), x["rate"]))
o.append("")
d = E["D01"]
assert d["t_hit"] == 1, "D01 not capped; adjust text"
o.append("Мэс засалчийн (D01) тооцоо: A = 380 үзлэг × 1 + 95 DRG-жин × 10 + 1,650 ажилбарын оноо = %s. D = %s, r = A ÷ D = %s. Цэвэр оноо = %s × %.2f × %s × M %s = %s. Онооны үнэ %.2f₮ бол түүхий дүн %s₮ гарна. Энэ нь таазаас (60%% × %s₮ × 3 = %s₮) их тул %s₮ болж хязгаарлагдана. Хэтэрсэн хэсгийг бусад эмчид хуваарилав."
         % (m(d["t_A"]), f3(d["t_D"]), m(d["t_r"]), m(d["t_B"]), d["t_K"], f3(d["t_D"]), f3(d["t_M"]), m(d["t_pts"]), d["t_v"], m(d["t_raw"]), m(d["base"]), m(d["t_capm"]), m(d["t_fin"])))
o.append("")
o.append("| Ажилтан (жишээ) | Шударга загвар ₮ | Шударга % | Турк-тохируулсан: онооны суурь | Цэвэр оноо | Турк-тохируулсан ₮ | Турк-тохируулсан % | Туркийн эх коэф. ₮ | Туркийн эх коэф. % |")
o.append("|---|---|---|---|---|---|---|---|---|")
for eid, lab in EXAMPLES:
    e, eo = E[eid], orig["emp"][eid]
    o.append("| %s (%s) | %s | %s | %s | %s | %s | %s | %s | %s |" % (lab, eid, m(e["bonus"]), p1(e["pct"]), e["t_basis"], m(e["t_pts"]), m(e["t_fin"]), p1(e["t_pct"]), m(eo["t_fin"]), p1(eo["t_pct"])))
o.append("")
o.append("\"Туркийн эх коэф.\" хувилбарт Туркийн жинхэнэ HAKUK (Ek-2) + Ek-4 нэмэгдэл, Ek-1 тааз, нэг нийтлэг сан хэрэглэв (`Параметр`: коэффициентийн багц = 2, дэд сан = 0).")
o.append("")
o.append("**Бүлгийн дундаж урамшуулал (хугацааны үндсэн цалингийн %) ба тэгш байдал:**")
o.append("")
o.append("| Бүлэг | Ажилтны тоо | Шударга загвар | Турк-тохируулсан | Туркийн эх коэф. |")
o.append("|---|---|---|---|---|")
for g in GROUPS + ["Нийт"]:
    sb, so = base["summ"][g], orig["summ"][g]
    o.append("| %s | %d | %s | %s | %s |" % (g, sb[0], p1(sb[3]), p1(sb[7]), p1(so[7])))
o.append("")
o.append("| Тэгш байдлын үзүүлэлт | Шударга загвар | Турк-тохируулсан | Туркийн эх коэф. |")
o.append("|---|---|---|---|")
labels = [("Хамгийн их ÷ хамгийн бага урамшуулал (₮, >0)", "{:.1f}x"), ("Хамгийн их ÷ хамгийн бага урамшууллын % (>0)", "{:.1f}x"),
          ("Эмчийн дундаж ₮ ÷ захиргаа-үйлчилгээний дундаж ₮", "{:.1f}x"), ("Эмчийн дундаж % ÷ сувилахуйн дундаж %", "{:.2f}x"),
          ("Урамшуулал 0 авсан ажилтны тоо", "{:.0f}")]
for lab, fm in labels:
    fb, tb = base["eq"][lab]
    to = orig["eq"][lab][1]
    o.append("| %s | %s | %s | %s |" % (lab, fm.format(fb), fm.format(tb), fm.format(to)))
o.append("")
o.append("**Дүгнэлт.** Сан ижил байхад шударга загвар бүх мэргэжлийн урамшууллын хувийг ойролцоо түвшинд барьж, мөнгөн дүнгийн ялгааг үндсэн цалингийн зөрүүгээр хязгаарласан. Туркт тохируулсан загварт эмчийн урамшууллын хувь сувилахуйнхаас өндөр бөгөөд өндөр үйл ажиллагаатай мэс засалч таазад хүрдэг. Туркийн эх коэффициентоор тооцоход зөрүү хамгийн их гарсан нь Туркт эмч бус ажилтны 92.6% тогтолцоог шударга бус гэж үзсэнтэй нийцэж байна.")
EX_TR = "\n".join(o)

# ---------------------------------------------------------------- COEF_TABLE
wb = load_workbook(XLSX, data_only=True)
c = wb["Коэффициент"]
ct = ["| Код | Албан тушаал | Бүлэг | Шударга загвар: коэф. / дээд % | Турк-тохируулсан: цолын коэф. + нэгжийн нэмэгдэл (санал) | Онооны суурь | Турк-тохируулсан тааз (санал) | Туркийн эх: HAKUK + Ek-4 | Туркийн эх тааз (Ek-1) |",
      "|---|---|---|---|---|---|---|---|---|"]
for row in range(6, 66):
    code = c.cell(row, 1).value
    if not code:
        continue
    v = [c.cell(row, col).value for col in range(1, 16)]
    add = (" + %.2f" % v[8]) if v[8] else ""
    tadd = (" + %.1f" % v[12]) if v[12] else ""
    ct.append("| %s | %s | %s | %.2f / %s | %.2f%s | %s | %s | %s%s | %s |"
              % (v[0], v[1], v[2], v[5], p1(v[6]).replace(".0%", "%"), v[7], add, v[9], p1(v[10]).replace(".0%", "%"),
                 ("%.2f" % v[11]).rstrip("0").rstrip("."), tadd, p1(v[13]).replace(".0%", "%")))
COEF = "\n".join(ct)

md = open(TEMPLATE, encoding="utf-8").read()
for tag, txt in [("<!-- EX_FAIR -->", EX_FAIR), ("<!-- EX_TR -->", EX_TR), ("<!-- COEF_TABLE -->", COEF)]:
    assert tag in md, tag
    md = md.replace(tag, txt)
open(OUT, "w", encoding="utf-8").write(md)
print("written", OUT)
for eid, lab in EXAMPLES:
    e = E[eid]
    print(eid, lab, round(e["bonus"]), round(e["pct"], 4), round(e["t_fin"]), round(orig["emp"][eid]["t_fin"]))
