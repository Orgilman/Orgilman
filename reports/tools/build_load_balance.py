# -*- coding: utf-8 -*-
"""Ачааллын тэнцвэрийн самбар (xlsx) үүсгэх скрипт.

Жигд ачаалал, жигд хариуцлагын удирдлагын тогтолцооны Excel самбар:
  ажлын каталог (стандарт минут) -> ажлын нэгдсэн бүртгэл -> ажилтан бүрийн ачаалал ÷ чадавх
  -> тасгийн тэнцвэрийн KPI (Gini, CV, max/дундаж, Price индекс, илүү цагийн төвлөрөл,
  тогтмол топ, таагүй ээлжийн зөрүү) -> дахин хуваарилах жагсаалт -> хураангуй ба Лоренцын муруй.

Бүх босго, коэффициент, стандарт минут нь САНАЛ (proposal). Жишээ тасаг, ажилтан, тоо
зохиомол: 15 ажилтан, 4 долоо хоног; 1-р долоо хоногт ажил цөөн хүнд төвлөрсөн
(Price-ийн хуулийг санагдуулам), 2–4-р долоо хоногт дүрмээр дахин хуваарилсан.

Ажиллуулах:  python3 build_load_balance.py [гаралтын_зам.xlsx]
Дараа нь xlsx skill-ийн recalc.py-аар дахин тооцоолно.
"""
import datetime
import math
import os
import sys

from openpyxl import Workbook
from openpyxl.chart import LineChart, Reference, ScatterChart, Series
from openpyxl.comments import Comment
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as CL
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.worksheet.datavalidation import DataValidation

OUT = sys.argv[1] if len(sys.argv) > 1 else \
    "/home/user/Orgilman/reports/Ачааллын тэнцвэрийн самбар.xlsx"

# ----------------------------------------------------------------- styles (бусад тооцоолууртай ижил)
FONT = "Arial"
F_BASE = Font(name=FONT, size=10)
F_IN = Font(name=FONT, size=10, color="0000FF")
F_LINK = Font(name=FONT, size=10, color="008000")
F_BOLD = Font(name=FONT, size=10, bold=True)
F_TITLE = Font(name=FONT, size=14, bold=True)
F_SEC = Font(name=FONT, size=11, bold=True, color="1F3864")
F_HDR = Font(name=FONT, size=10, bold=True, color="FFFFFF")
F_NOTE = Font(name=FONT, size=9, italic=True, color="595959")
FILL_HDR = PatternFill("solid", fgColor="1F3864")
FILL_HDR2 = PatternFill("solid", fgColor="2F5597")
FILL_IN = PatternFill("solid", fgColor="FFF2CC")
FILL_KEY = PatternFill("solid", fgColor="FFFF00")
FILL_SEC = PatternFill("solid", fgColor="D9E1F2")
FILL_OUT = PatternFill("solid", fgColor="E2EFDA")
FILL_HELP = PatternFill("solid", fgColor="F2F2F2")
FILL_G = PatternFill("solid", fgColor="C6EFCE")
FILL_Y = PatternFill("solid", fgColor="FFEB9C")
FILL_R = PatternFill("solid", fgColor="FFC7CE")
FILL_B = PatternFill("solid", fgColor="DDEBF7")
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)

PCT = '0.0%;(0.0%);"-"'
NUM0 = '#,##0;(#,##0);"-"'
NUM1 = '#,##0.0;(#,##0.0);"-"'
NUM2 = '0.00'
NUM3 = '0.000'
TOPFMT = '"Топ";;"-"'
DATE = 'yyyy-mm-dd'

wb = Workbook()


def q(sheet):
    return "'%s'" % sheet


def name(nm, sheet, ref):
    wb.defined_names[nm] = DefinedName(nm, attr_text="%s!%s" % (q(sheet), ref))


def put(ws, cell, value, font=None, fmt=None, fill=None, align=None, border=True):
    c = ws[cell]
    c.value = value
    if font is None:
        if isinstance(value, str) and value.startswith("="):
            font = F_LINK if "!" in value else F_BASE
        else:
            font = F_BASE
    c.font = font
    if fmt:
        c.number_format = fmt
    if fill:
        c.fill = fill
    if align:
        c.alignment = align
    if border:
        c.border = BORDER
    return c


def inp(ws, cell, value, fmt=None, key=False, align=None):
    return put(ws, cell, value, font=F_IN, fmt=fmt, fill=FILL_KEY if key else FILL_IN, align=align)


def header(ws, row, col0, labels, height=42, fill=FILL_HDR):
    for i, lab in enumerate(labels):
        c = ws.cell(row=row, column=col0 + i, value=lab)
        c.font = F_HDR
        c.fill = fill
        c.alignment = CENTER
        c.border = BORDER
    ws.row_dimensions[row].height = height


def section(ws, cell, text):
    c = ws[cell]
    c.value = text
    c.font = F_SEC


def note(ws, cell, text):
    c = ws[cell]
    c.value = text
    c.font = F_NOTE
    c.alignment = Alignment(wrap_text=False, vertical="top")


def widths(ws, d):
    for k, v in d.items():
        ws.column_dimensions[k].width = v


def dv_list(ws, rng, formula, allow_blank=True):
    d = DataValidation(type="list", formula1=formula, allow_blank=allow_blank)
    d.error = "Жагсаалтаас сонгоно уу"
    d.errorTitle = "Буруу утга"
    ws.add_data_validation(d)
    d.add(rng)


def rag_cf(ws, rng, green_expr, red_expr, first):
    """first = range-ийн зүүн дээд нүд (жишээ 'H6'); *_expr нь {c}-г орлуулах нөхцөл."""
    ws.conditional_formatting.add(rng, FormulaRule(formula=[red_expr.format(c=first)], fill=FILL_R))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[green_expr.format(c=first)], fill=FILL_G))
    ws.conditional_formatting.add(rng, FormulaRule(formula=["ISNUMBER(%s)" % first], fill=FILL_Y))


# ======================================================================
# DATA (жишээ, зохиомол)
# ======================================================================
UNIT = "Дотрын тасаг (жишээ)"
WEEKS = 4
START = datetime.date(2026, 11, 2)   # Даваа гараг

# Ажлын каталог: код, нэр, ангилал, нэгж, стандарт минут, тайлбар
CATALOG = [
    ("T01", "Өвчтөн хүлээн авах, анхны үзлэг (эмч)", "эмнэлзүйн", "1 өвчтөн", 45, "HIS: хэвтэлт"),
    ("T02", "Өдөр тутмын эмчийн үзлэг", "эмнэлзүйн", "1 өвчтөн-өдөр", 12, "HIS: үзлэгийн тэмдэглэл"),
    ("T03", "Гаргалтын дүгнэлт, шилжүүлэх бичиг (эмч)", "эмнэлзүйн", "1 өвчтөн", 30, "HIS: гаргалт"),
    ("T04", "Сувилахуйн тусламж (хүндийн оноо)", "эмнэлзүйн", "1 хүндийн оноо", 10, "Сувилахуйн хүндийн үнэлгээ; 1 оноо = 10 мин"),
    ("T05", "Эм тараах ээлж", "эмнэлзүйн", "1 удаа", 40, "HIS: эмийн бүртгэл"),
    ("T06", "Сувилахуйн ажилбар (судас, катетер, боолт)", "эмнэлзүйн", "1 ажилбар", 20, "HIS: ажилбар"),
    ("T07", "Гаргалтын зөвлөгөө, өвчтөний сургалт (сувилагч)", "эмнэлзүйн", "1 өвчтөн", 20, "HIS / гараар"),
    ("T08", "Асаргааны тусламж (ариун цэвэр, хооллолт, байрлал)", "эмнэлзүйн", "1 удаа", 15, "Гараар"),
    ("T09", "Өвчтөн зөөвөрлөх, дагалдах", "эмнэлзүйн", "1 удаа", 20, "Гараар"),
    ("T10", "Шинэ ажилтан, резидентэд дадлага удирдах", "үл харагдах", "1 цаг", 60, "Гараар; дадлага удирдагчийн эмнэлзүйн чадавхыг ашиглана"),
    ("T11", "Хороо, ажлын хэсгийн хурал", "үл харагдах", "1 хурал", 60, "Гараар (хурлын тэмдэглэл)"),
    ("T12", "Сургалт бэлтгэх, явуулах", "үл харагдах", "1 сургалт", 90, "Гараар"),
    ("T13", "Баримтжуулалт нөхөх, эмнэлзүйн аудит", "үл харагдах", "1 удаа", 30, "Гараар"),
    ("T14", "Ээлжийн хуваарь, ажил зохицуулах (захиргааны «гэрийн ажил»)", "үл харагдах", "1 удаа", 30, "Гараар"),
    ("T15", "Өдрийн богино хурал (huddle) удирдах, бэлтгэх", "үл харагдах", "1 удаа", 15, "Гараар; ээлжлэх хуваарьтай"),
    ("T16", "Тасгийн удирдлагын ажил, тайлан", "захиргааны", "1 цаг", 60, "Гараар"),
    ("T17", "HIS бүртгэл, эмийн нөөцийн захиалга", "захиргааны", "1 удаа", 20, "HIS"),
    ("T18", "Шөнийн ээлж / жижүүр", "таагүй ээлж", "1 ээлж", 0, "Цагийн бүртгэл; ажлын агуулга эмнэлзүйн мөрөөр орно, энд зөвхөн тоолно"),
    ("T19", "Амралтын өдрийн ээлж", "таагүй ээлж", "1 ээлж", 0, "Цагийн бүртгэл; зөвхөн тоолно"),
    ("T20", "Баярын өдрийн ээлж", "таагүй ээлж", "1 ээлж", 0, "Цагийн бүртгэл; зөвхөн тоолно"),
    ("T21", "Илүү цаг (цагийн бүртгэлээс)", "таагүй ээлж", "1 цаг", 0, "Цагийн бүртгэл; илүү цагийн төвлөрлийн KPI-д"),
]
STDMIN = {c[0]: c[4] for c in CATALOG}

# Ажилтан: ID, нэр, албан тушаал, ажлын бүлэг, FTE, ур чадварын коэф., бусад хасалт (ц/7х),
#          ээлжийн сан, таагүй ээлжийн өмнөх үлдэгдэл, тайлбар
STAFF = [
    ("E01", "Б.Ганбаатар", "Тасгийн эрхлэгч (эмч)", "Эмч", 1.0, 1.0, 4, "Үгүй", 0, "Эмнэлгийн түвшний хурал 4 ц/7х; шөнийн ээлжээс чөлөөлсөн"),
    ("E02", "Д.Сарантуяа", "Эмчлэгч эмч", "Эмч", 1.0, 1.0, 0, "Эмч", 0, ""),
    ("E03", "Ц.Төмөрбаатар", "Эмчлэгч эмч", "Эмч", 1.0, 1.0, 0, "Эмч", -1, "Өмнөх улиралд таагүй ээлж 1-ээр дутуу"),
    ("E04", "Н.Мөнхзул", "Резидент эмч", "Эмч", 1.0, 0.8, 0, "Эмч", 0, "Ур чадварын коэф. 0.8 (резидент)"),
    ("E05", "Г.Оюунчимэг", "Ахлах сувилагч", "Сувилагч", 1.0, 1.0, 0, "Үгүй", 0, "Ээлжийн хуваарь, удирдлага бүртгэлд орно"),
    ("E06", "А.Нарантуяа", "Сувилагч", "Сувилагч", 1.0, 1.0, 0, "Сувилагч", 0, ""),
    ("E07", "Э.Болормаа", "Сувилагч (дадлага удирдагч)", "Сувилагч", 1.0, 1.0, 0, "Сувилагч", 1, "Өмнөх улиралд таагүй ээлж 1-ээр илүү"),
    ("E08", "С.Энхтуяа", "Сувилагч", "Сувилагч", 1.0, 1.0, 0, "Сувилагч", 1, ""),
    ("E09", "П.Батцэцэг", "Сувилагч", "Сувилагч", 1.0, 1.0, 0, "Сувилагч", 0, ""),
    ("E10", "Ж.Цэцэгмаа", "Сувилагч (0.5 орон тоо)", "Сувилагч", 0.5, 1.0, 0, "Сувилагч", 0, "Хагас орон тоо"),
    ("E11", "О.Хулан", "Сувилагч (шинэ төгсөгч)", "Сувилагч", 1.0, 0.8, 0, "Сувилагч", -1, "Ур чадварын коэф. 0.8 (эхний жил)"),
    ("E12", "Л.Номин", "Сувилагч", "Сувилагч", 1.0, 1.0, 4, "Сувилагч", -1, "Магистрын сургалт 4 ц/7х"),
    ("E13", "Х.Дулмаа", "Асрагч", "Асрагч", 1.0, 1.0, 0, "Асрагч", 0, ""),
    ("E14", "Р.Алтанцэцэг", "Асрагч", "Асрагч", 1.0, 1.0, 0, "Асрагч", 0, ""),
    ("E15", "Т.Мөнхбат", "Тасгийн бүртгэл, нярав", "Захиргаа", 1.0, 1.0, 0, "Үгүй", 0, ""),
]
NS = len(STAFF)
IDS = [s[0] for s in STAFF]
STD_HRS, NONLOG = 40, 0.10
CAP = {s[0]: round(s[4] * STD_HRS * (1 - NONLOG) * s[5] * 60 - s[6] * 60) for s in STAFF}

# Зорилтот ачааллын харьцаа (жишээ өгөгдөл үүсгэхэд л хэрэглэнэ; файлд тооцоо томьёогоор).
# 1-р 7 хоног: цөөн «баатар» (E02, E05, E07, E08) ажлын ихэнхийг үүрнэ.
TARGET = {
    1: dict(E01=0.90, E02=1.68, E03=0.52, E04=0.70, E05=1.76, E06=0.80, E07=1.66, E08=1.56,
            E09=0.58, E10=0.45, E11=0.52, E12=0.60, E13=0.88, E14=0.58, E15=0.76),
    2: dict(E01=0.97, E02=1.06, E03=1.00, E04=0.94, E05=1.12, E06=0.97, E07=1.04, E08=1.02,
            E09=0.99, E10=0.93, E11=0.90, E12=0.96, E13=0.98, E14=0.95, E15=0.94),
    3: dict(E01=0.95, E02=1.03, E03=1.01, E04=0.96, E05=1.18, E06=0.99, E07=1.00, E08=1.05,
            E09=1.02, E10=0.97, E11=0.84, E12=0.98, E13=1.00, E14=0.97, E15=0.95),
    4: dict(E01=0.96, E02=1.04, E03=1.02, E04=0.97, E05=1.19, E06=1.01, E07=1.02, E08=1.00,
            E09=1.05, E10=0.99, E11=0.68, E12=1.00, E13=1.01, E14=0.98, E15=0.96),
}

# 2–4-р 7 хоногт нийт ачаалал 1-р 7 хоногтой ойролцоо байхаар (E05, E11-ээс бусдыг) 0.98-аар жигдэлнэ
for _w in (2, 3, 4):
    for _p in TARGET[_w]:
        if _p not in ("E05", "E11"):
            TARGET[_w][_p] = round(TARGET[_w][_p] * 0.98, 3)

# Ээлжлэх үүргийн сан (2-р 7 хоногоос эхэлнэ) ба үүргүүд (код, нэр, офсет, ажлын код, тоо)
ROT_POOL = ["E03", "E06", "E07", "E08", "E09", "E10", "E11", "E12", "E04"]
ROT_DUTIES = [
    ("Huddle удирдагч (5 удаа)", 0, "T15", 5),
    ("Баримтжуулалтын аудит (3 удаа)", 3, "T13", 3),
    ("Чанарын хорооны төлөөлөгч (1 хурал)", 6, "T11", 1),
]


def rot_person(week, offset):
    return ROT_POOL[(week - 2 + offset) % len(ROT_POOL)]


# Үл харагдах ба захиргааны ажил (тогтмол хэсэг): {(id, week): {код: тоо}}
INV = {}


def add_inv(pid, wk, code, n):
    INV.setdefault((pid, wk), {})
    INV[(pid, wk)][code] = INV[(pid, wk)].get(code, 0) + n


# 1-р 7 хоног: сайн дурын зарчмаар — «гэрийн ажил» цөөн хүнд
for code, n in [("T14", 10), ("T11", 3), ("T10", 4), ("T16", 6), ("T13", 2)]:
    add_inv("E05", 1, code, n)
for code, n in [("T10", 6), ("T12", 1), ("T15", 5), ("T13", 3)]:
    add_inv("E07", 1, code, n)
for code, n in [("T10", 4), ("T11", 2), ("T13", 4), ("T12", 1)]:
    add_inv("E02", 1, code, n)
for code, n in [("T13", 2), ("T11", 1)]:
    add_inv("E08", 1, code, n)
add_inv("E01", 1, "T16", 8)
add_inv("E01", 1, "T11", 1)
# 2–4-р 7 хоног: дүрмээр (ээлжлэх хуваарь, хуваарилсан дадлага)
for wk in (2, 3, 4):
    add_inv("E01", wk, "T16", 6)
    add_inv("E01", wk, "T11", 1)
    add_inv("E01", wk, "T12", 1)
    add_inv("E05", wk, "T14", 8)
    add_inv("E05", wk, "T16", 4)
    add_inv("E15", wk, "T14", 2)
    for _, off, code, n in ROT_DUTIES:
        add_inv(rot_person(wk, off), wk, code, n)
    # дадлага удирдах: E07, E08 хооронд, резидентийг E02, E03 ээлжилнэ
    add_inv("E07", wk, "T10", 2)
    add_inv("E08", wk, "T10", 2)
    add_inv("E02" if wk % 2 == 0 else "E03", wk, "T10", 2)
    add_inv("E02" if wk % 2 == 1 else "E03", wk, "T12", 1)
    add_inv("E09", wk, "T12", 1 if wk == 3 else 0)

# Үндсэн эмнэлзүйн ажлын бүтэц (бүлгээр): [(код, хувь)] — үлдэгдлийг эхний кодоор нөхнө
MIX = {
    "Эмч": [("T02", 0.55), ("T01", 0.30), ("T03", 0.15)],
    "Сувилагч": [("T04", 0.62), ("T05", 0.18), ("T06", 0.14), ("T07", 0.06)],
    "Асрагч": [("T08", 0.80), ("T09", 0.20)],
    "Захиргаа": [("T17", 0.85), ("T09", 0.15)],
}
GROUP = {s[0]: s[3] for s in STAFF}


def gen_rows():
    rows = []   # (week, id, code, count, source)
    for wk in range(1, WEEKS + 1):
        for pid in IDS:
            target = TARGET[wk][pid] * CAP[pid]
            inv = INV.get((pid, wk), {})
            inv_min = sum(STDMIN[c] * n for c, n in inv.items())
            rest = max(0.0, target - inv_min)
            mix = MIX[GROUP[pid]]
            counts = {}
            for code, share in mix[1:]:
                counts[code] = int(round(rest * share / STDMIN[code]))
            used = sum(STDMIN[c] * n for c, n in counts.items())
            first = mix[0][0]
            counts[first] = int(round((rest - used) / STDMIN[first]))
            for code, _ in mix:
                if counts.get(code, 0) > 0:
                    rows.append((wk, pid, code, counts[code], "HIS"))
            for code, n in sorted(inv.items()):
                if n > 0:
                    rows.append((wk, pid, code, n, "Гараар"))
    return rows


# --------------------------------------------------------------- таагүй ээлж (жишээ)
POOL_OF = {s[0]: s[7] for s in STAFF}
FTE = {s[0]: s[4] for s in STAFF}
CARRY = {s[0]: s[8] for s in STAFF}
W_NIGHT, W_WEEKEND, W_HOLIDAY = 1, 1, 2
# Долоо хоног бүрийн хэрэгцээ: сан -> (шөнө, амралтын өдөр, баяр)
DEMAND = {
    "Эмч": {1: (7, 2, 0), 2: (7, 2, 0), 3: (7, 2, 1), 4: (7, 2, 0)},
    "Сувилагч": {1: (7, 4, 0), 2: (7, 4, 0), 3: (7, 4, 2), 4: (7, 4, 0)},
    "Асрагч": {1: (0, 2, 0), 2: (0, 2, 0), 3: (0, 2, 1), 4: (0, 2, 0)},
}
# 1-р 7 хоног: «үргэлж зөвшөөрдөг» хэдэн хүнд төвлөрсөн (гараар)
SHIFT_W1 = {
    "E02": (4, 2, 0), "E04": (3, 0, 0), "E03": (0, 0, 0),
    "E07": (3, 2, 0), "E08": (3, 1, 0), "E06": (1, 1, 0),
    "E13": (0, 2, 0), "E14": (0, 0, 0),
}
CODES_SHIFT = ("T18", "T19", "T20")
WEIGHT = {"T18": W_NIGHT, "T19": W_WEEKEND, "T20": W_HOLIDAY}
MAXPW = {"T18": 3, "T19": 2, "T20": 1}


def gen_shifts():
    """2–4-р 7 хоногт шударга хуваарийн алгоритм: дараагийн ээлжийг үлдэгдэл нь хамгийн
    сөрөг (fair share-ээс хамгийн их дутуу) хүнд өгнө. Буцаах: {(id, wk): {code: n}}."""
    out = {}
    units = {pid: 0.0 for pid in IDS}
    for pid, (n, we, h) in SHIFT_W1.items():
        out[(pid, 1)] = {"T18": n, "T19": we, "T20": h}
        units[pid] += n * W_NIGHT + we * W_WEEKEND + h * W_HOLIDAY
    for wk in range(2, WEEKS + 1):
        for pool, dem in DEMAND.items():
            members = [p for p in IDS if POOL_OF[p] == pool]
            fte_sum = sum(FTE[p] for p in members)
            nN, nWE, nH = dem[wk]
            for code, k in (("T20", nH), ("T18", nN), ("T19", nWE)):
                for _ in range(k):
                    tot = sum(units[p] for p in members) + WEIGHT[code]

                    def bal(p):
                        return CARRY[p] + units[p] - tot * FTE[p] / fte_sum
                    cand = [p for p in members
                            if out.get((p, wk), {}).get(code, 0) < MAXPW[code] * (1 if FTE[p] >= 1 else 0.5) + (0 if FTE[p] >= 1 else 0.5)]
                    p = min(cand, key=lambda x: (bal(x), x))
                    out.setdefault((p, wk), {})
                    out[(p, wk)][code] = out[(p, wk)].get(code, 0) + 1
                    units[p] += WEIGHT[code]
    return out


# Илүү цаг (цаг): 1-р 7 хоногт баатруудад төвлөрсөн, дараа нь ээлжилсэн
OT = {
    1: dict(E05=10, E07=8, E02=8, E08=6, E01=2),
    2: {p: 1 for p in ["E02", "E03", "E04", "E05", "E06", "E07", "E08", "E09", "E11", "E12", "E13", "E14"]},
    3: {p: 1 for p in ["E01", "E02", "E03", "E04", "E05", "E06", "E07", "E08", "E09", "E10", "E12", "E13", "E14"]},
    4: dict({p: 1 for p in ["E02", "E03", "E04", "E06", "E07", "E08", "E09", "E10", "E12", "E13", "E14", "E15"]}, E05=1.5),
}

REG = gen_rows()
SH = gen_shifts()
for (pid, wk), d in sorted(SH.items(), key=lambda x: (x[0][1], x[0][0])):
    for code in CODES_SHIFT:
        if d.get(code, 0) > 0:
            REG.append((wk, pid, code, d[code], "Цагийн бүртгэл"))
for wk, d in OT.items():
    for pid, h in d.items():
        REG.append((wk, pid, "T21", h, "Цагийн бүртгэл"))
REG.sort(key=lambda r: (r[0], IDS.index(r[1]), r[2]))

# Ур чадварын матриц: 0 чадахгүй, 1 суралцаж буй, 2 бие даан хийнэ, 3 зааж сургана
SKILLS = [
    ("C01", "Сэхээн амьдруулалтыг ахлах (ACLS)"),
    ("C02", "Цус, цусан бүтээгдэхүүн сэлбэх"),
    ("C03", "Төв венийн катетерийн арчилгаа"),
    ("C04", "Инсулины судсаар дусаах протокол"),
    ("C05", "Зүрхний монитор, ЗЦБ уншиж дохио өгөх"),
    ("C06", "Эмийн нөөц захиалга (HIS)"),
    ("C07", "Ээлжийн хуваарь гаргах"),
    ("C08", "Халдвар хяналтын аудит"),
    ("C09", "Шинэ ажилтанд дадлага удирдах"),
    ("C10", "Ачааллын самбар шинэчлэх"),
]
SKILL_M = {   # ID: [C01..C10]
    "E01": [3, 3, 2, 3, 3, 1, 2, 2, 3, 3],
    "E02": [3, 3, 2, 1, 3, 0, 0, 1, 3, 1],
    "E03": [2, 3, 1, 1, 3, 0, 0, 1, 2, 0],
    "E04": [1, 2, 1, 1, 2, 0, 0, 0, 0, 0],
    "E05": [2, 3, 3, 3, 2, 3, 3, 3, 3, 3],
    "E06": [1, 2, 2, 1, 2, 1, 0, 2, 1, 0],
    "E07": [2, 3, 3, 1, 2, 2, 1, 3, 3, 1],
    "E08": [1, 2, 2, 1, 2, 1, 0, 2, 2, 2],
    "E09": [1, 2, 2, 1, 2, 2, 1, 2, 1, 1],
    "E10": [1, 2, 1, 1, 1, 1, 0, 1, 0, 0],
    "E11": [0, 1, 1, 0, 1, 0, 0, 1, 0, 0],
    "E12": [1, 2, 2, 1, 2, 1, 0, 2, 1, 0],
    "E13": [0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    "E14": [0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
    "E15": [0, 0, 0, 0, 0, 3, 1, 0, 0, 2],
}
TRAIN_PLAN = {"C04": "E07, E09 (дотрын эмчийн удирдлагаар, 6 долоо хоног)",
              "C07": "E09, E11 (ахлах сувилагчтай хамт, 8 долоо хоног)"}

RACI_ROLES = ["Тасгийн эрхлэгч", "Эмчлэгч эмч", "Ахлах сувилагч", "Сувилагч", "Асрагч",
              "Бүртгэл, нярав", "Чанарын алба", "Хүний нөөц"]
RACI = [
    ("Өвчтөн хүлээн авах, эмчилгээний төлөвлөгөө", ["I", "A/R", "C", "R", "I", "R", "", ""]),
    ("Сувилагчид өвчтөн хуваарилах (хүндийн оноогоор)", ["I", "C", "A/R", "C", "I", "", "", ""]),
    ("Ээлжийн хуваарь, таагүй ээлжийн тэнцвэр", ["A", "C", "R", "C", "C", "", "", "C"]),
    ("Гаргалт ба шилжүүлэг", ["I", "A/R", "C", "R", "R", "R", "", ""]),
    ("Эмийн аюулгүй байдал, тохиолдлын мэдээлэл", ["I", "C", "A", "R", "I", "", "C", ""]),
    ("Долоо хоногийн ачааллын самбар, дахин хуваарилалт", ["A", "C", "R", "C", "C", "R", "C", "I"]),
    ("Шинэ ажилтны дадлага (preceptorship)", ["I", "C", "A", "R", "", "", "", "C"]),
    ("Халдвар хяналтын аудит (ээлжээр)", ["I", "I", "A", "R", "R", "", "C", ""]),
    ("Өдрийн богино хурал (huddle, ээлжээр удирдана)", ["A", "R", "C", "R", "R", "I", "", ""]),
    ("Хэт ачааллын дохио (андон) хүлээн авч шийдэх", ["A", "C", "R", "C", "C", "C", "I", "C"]),
]

# ======================================================================
# 1. Заавар
# ======================================================================
ws0 = wb.active
ws0.title = "Заавар"

# ======================================================================
# 2. Параметр
# ======================================================================
wsP = wb.create_sheet("Параметр")
widths(wsP, {"A": 52, "B": 14, "C": 12, "D": 70})
put(wsP, "A1", "Параметр — бүх тоо САНАЛ; тасаг өөрийн суурь өгөгдлөөр тохируулна", F_TITLE, border=False)
note(wsP, "A2", "Цэнхэр бичиг, шар дэвсгэр = оруулах нүд. Хар = томьёо. Нэрлэсэн нүдийг (жишээ P_Over) бүх хуудас ашиглана.")
header(wsP, 4, 1, ["Параметр", "Утга", "Нэгж", "Тайлбар / эх сурвалж"], 30)
PROW = [5]


def prow(label, value, fmt=None, unit="", desc="", nm=None, is_input=True, key=False):
    r = PROW[0]
    put(wsP, "A%d" % r, label, align=WRAP)
    if is_input:
        inp(wsP, "B%d" % r, value, fmt, key=key)
    else:
        put(wsP, "B%d" % r, value, fmt=fmt, fill=FILL_OUT)
    put(wsP, "C%d" % r, unit)
    put(wsP, "D%d" % r, desc, align=WRAP)
    if nm:
        name(nm, "Параметр", "$B$%d" % r)
    PROW[0] += 1
    return r


def psec(text):
    r = PROW[0]
    for col in "ABCD":
        wsP["%s%d" % (col, r)].fill = FILL_SEC
        wsP["%s%d" % (col, r)].border = BORDER
    wsP["A%d" % r].value = text
    wsP["A%d" % r].font = F_SEC
    PROW[0] += 1


psec("Ерөнхий")
prow("Нэгжийн нэр", UNIT, unit="", desc="Жишээ тасаг; бодит нэгжийн нэрээр солино", nm="P_Unit")
prow("Хугацааны эхлэх огноо (1-р 7 хоногийн Даваа)", START, DATE, "огноо", "Жишээ", nm="P_Start")
prow("Шинжлэх (сонгосон) 7 хоног", 4, "0", "1–4", "Хураангуй, Дахин_хуваарилах, Лоренцын муруй энэ 7 хоногийг харуулна", nm="P_Week", key=True)
psec("Чадавх")
prow("Нэг 7 хоногийн стандарт ажлын цаг (1.0 орон тоо)", STD_HRS, NUM0, "цаг", "Хөдөлмөрийн хуулийн 40 цагийн долоо хоног; тасгийн гэрээгээр тохируулна", nm="P_StdHrs")
prow("Бүртгэгдэхгүй цагийн хувь (завсарлага, ээлж хүлээлцэх, шилжилт)", NONLOG, PCT, "%", "САНАЛ. WISN-ийн «боломжит ажлын цаг»-ийн санаа: бүртгэлд орохгүй цагийг чадавхаас хасна", nm="P_NonLog")
prow("Боломжит цаг / 7 хоног (1.0 орон тоо)", "=P_StdHrs*(1-P_NonLog)", NUM1, "цаг", "Стандарт цаг × (1 − бүртгэгдэхгүй хувь)", nm="P_AvailHrs", is_input=False)
psec("Ачааллын харьцааны бүс (ачаалал ÷ чадавх)")
prow("Зорилтот бүсийн доод хязгаар", 0.85, NUM2, "харьцаа", "САНАЛ: 0.85–1.10 хэвийн", nm="P_BandLo")
prow("Зорилтот бүсийн дээд хязгаар", 1.10, NUM2, "харьцаа", "САНАЛ", nm="P_BandHi")
prow("Хэт ачааллын босго (дахин хуваарилах)", 1.15, NUM2, "харьцаа", "САНАЛ: 2 дараалсан 7 хоног давбал шилжүүлэх / нөхөх", nm="P_Over")
prow("Дутуу ачааллын босго", 0.70, NUM2, "харьцаа", "САНАЛ: доош бол ажил нэмэх эсвэл сургах", nm="P_Under")
prow("Дахин хуваарилахад зорилтот харьцаа", 1.00, NUM2, "харьцаа", "Шилжүүлэх/нэмэх минутыг энэ түвшинд хүргэхээр тооцно", nm="P_Target")
psec("Тэнцвэрийн KPI-ийн босго (ногоон / улаан)")
prow("Gini — ногоон (<)", 0.15, NUM2, "", "САНАЛ: <0.15 сайн, 0.15–0.25 ажиглах, >0.25 арга хэмжээ", nm="P_GiniG")
prow("Gini — улаан (>)", 0.25, NUM2, "", "САНАЛ", nm="P_GiniR")
prow("Хувилбарын коэффициент (CV) — ногоон (<)", 0.20, NUM2, "", "САНАЛ: сувилахуйн хүндийн онооны CV-г тэнцвэрийн хэмжүүр болгож хэрэглэсэн жишээ бий (SJSU QI)", nm="P_CVG")
prow("CV — улаан (>)", 0.30, NUM2, "", "САНАЛ", nm="P_CVR")
prow("Max ÷ дундаж — ногоон (<)", 1.30, NUM2, "", "САНАЛ: хамгийн их ачаалалтай хүнийг хамгаалах (min-max) санаа", nm="P_MMG")
prow("Max ÷ дундаж — улаан (>)", 1.50, NUM2, "", "САНАЛ", nm="P_MMR")
prow("Price индекс — ногоон (≤)", 1.30, NUM2, "", "САНАЛ. Price индекс = топ ⌈√N⌉ хүний эзлэх хувь ÷ (⌈√N⌉ ÷ N). Тэгш үед 1.0; Price-ийн «хууль» N=15 үед ≈1.9 гэж таамаглана", nm="P_PriceG")
prow("Price индекс — улаан (>)", 1.60, NUM2, "", "САНАЛ", nm="P_PriceR")
prow("Илүү цагийн «топ» бүлгийн хэмжээ (ажилтны хувь)", 0.10, PCT, "%", "Топ-10% = ⌈0.10 × N⌉ хүн (N=15 үед 2 хүн)", nm="P_TopShare")
prow("Илүү цагийн топ-10%-ийн хувь — ногоон (≤)", 0.20, PCT, "%", "САНАЛ", nm="P_OTG")
prow("Илүү цагийн топ-10%-ийн хувь — улаан (>)", 0.35, PCT, "%", "САНАЛ: 3–5% хүн хамтын ажлын 20–35%-ийг хийдэг (Cross, Rebele & Grant 2016) хэв маягийг сануулна", nm="P_OTR")
prow("Тогтмол топ: сүүлийн 4 долоо хоногт топ-10%-д орсон тоо (≥)", 3, NUM0, "7 хоног", "САНАЛ: 4-өөс ≥3 удаа → тэмдэглэнэ", nm="P_PersistK")
prow("Тогтмол топ хүний тоо — улаан (≥)", 2, NUM0, "хүн", "САНАЛ: 1 хүн = шар, ≥2 = улаан", nm="P_PersistR")
prow("Таагүй ээлжийн хамгийн их зөрүү — ногоон (≤)", 2, NUM1, "нэгж", "САНАЛ: шударга хувиас ±2 ээлж", nm="P_SDG")
prow("Таагүй ээлжийн хамгийн их зөрүү — улаан (>)", 3, NUM1, "нэгж", "САНАЛ", nm="P_SDR")
psec("Таагүй ээлжийн жин (шударга хуваарийн нэгж)")
prow("Шөнийн ээлж / жижүүр", W_NIGHT, NUM1, "нэгж", "САНАЛ", nm="P_WNight")
prow("Амралтын өдрийн ээлж", W_WEEKEND, NUM1, "нэгж", "САНАЛ", nm="P_WWeekend")
prow("Баярын өдрийн ээлж", W_HOLIDAY, NUM1, "нэгж", "САНАЛ: баярын ээлж 2 нэгж", nm="P_WHoliday")
psec("Ур чадвар (bus factor)")
prow("«Чадварлаг» гэж тооцох түвшин (≥)", 2, NUM0, "0–3", "0 чадахгүй, 1 суралцаж буй, 2 бие даан хийнэ, 3 зааж сургана", nm="P_SkillLvl")
prow("Чухал ажил бүрт хамгийн цөөндөө чадварлаг хүн", 3, NUM0, "хүн", "САНАЛ: bus factor ≥ 3", nm="P_BusMin")
note(wsP, "A%d" % (PROW[0] + 1), "Эх сурвалж ба үндэслэл: тайлангийн «Жигд ачаалал, жигд хариуцлагын удирдлагын тогтолцоо» хэсэг. Ажлын байрны ачааллын тэгш бус байдлын хэвлэгдсэн босго олдоогүй тул бүх босго нь эхлэх санал; 3 сарын туршилтын суурь өгөгдлөөр тохируулна.")
wsP.freeze_panes = "A5"

# ======================================================================
# 3. Ажлын_каталог
# ======================================================================
wsC = wb.create_sheet("Ажлын_каталог")
widths(wsC, {"A": 8, "B": 52, "C": 14, "D": 16, "E": 12, "F": 12, "G": 60})
put(wsC, "A1", "Ажлын каталог — бүх ажлыг (үл харагдах ажлыг оруулаад) стандарт минуттай ил тод болгоно", F_TITLE, border=False)
note(wsC, "A2", "Стандарт минут = САНАЛ. Тасгийн WISN шинжээчдийн баг (эмч, сувилагч, чанарын алба) цаг хэмжилт, зөвшилцлөөр тогтооно. Таагүй ээлжийн мөрүүд 0 минут: зөвхөн тоолж, шударга хуваарьт ашиглана.")
header(wsC, 4, 1, ["Код", "Ажлын төрөл", "Ангилал", "Хэмжих нэгж", "Стандарт минут", "Ачаалалд тооцох", "Өгөгдлийн эх сурвалж / тайлбар"])
C0 = 5
for i, (code, nm_, cat, unit, mins, src) in enumerate(CATALOG):
    r = C0 + i
    put(wsC, "A%d" % r, code, F_BOLD)
    put(wsC, "B%d" % r, nm_, align=WRAP)
    inp(wsC, "C%d" % r, cat)
    put(wsC, "D%d" % r, unit)
    inp(wsC, "E%d" % r, mins, NUM0)
    put(wsC, "F%d" % r, '=IF(E%d>0,"Тийм","Үгүй (тоолно)")' % r)
    put(wsC, "G%d" % r, src, align=WRAP)
C1 = C0 + len(CATALOG) - 1
dv_list(wsC, "C%d:C%d" % (C0, C1), '"эмнэлзүйн,захиргааны,үл харагдах,таагүй ээлж"')
name("Cat_Code", "Ажлын_каталог", "$A$%d:$A$%d" % (C0, C1))
name("Cat_Name", "Ажлын_каталог", "$B$%d:$B$%d" % (C0, C1))
name("Cat_Class", "Ажлын_каталог", "$C$%d:$C$%d" % (C0, C1))
name("Cat_Min", "Ажлын_каталог", "$E$%d:$E$%d" % (C0, C1))
r = C1 + 2
section(wsC, "A%d" % r, "Ангиллаар (бүх 4 долоо хоног, мин)")
header(wsC, r + 1, 1, ["", "Ангилал", "Нийт минут", "Нийтийн хувь"], 30)
for j, cat in enumerate(["эмнэлзүйн", "үл харагдах", "захиргааны", "таагүй ээлж"]):
    rr = r + 2 + j
    put(wsC, "B%d" % rr, cat)
    put(wsC, "C%d" % rr, "=SUMIFS(Reg_Min,Reg_Class,B%d)" % rr, fmt=NUM0)
    put(wsC, "D%d" % rr, "=IF(SUM($C$%d:$C$%d)=0,0,C%d/SUM($C$%d:$C$%d))" % (r + 2, r + 5, rr, r + 2, r + 5), fmt=PCT)
wsC.freeze_panes = "A5"

# ======================================================================
# 4. Ажилтан
# ======================================================================
wsE = wb.create_sheet("Ажилтан")
widths(wsE, {"A": 7, "B": 16, "C": 28, "D": 12, "E": 8, "F": 11, "G": 12, "H": 12, "I": 12, "J": 12, "K": 12, "L": 50})
put(wsE, "A1", "Ажилтан ба чадавх", F_TITLE, border=False)
note(wsE, "A2", "Чадавх (мин/7х) = FTE × боломжит цаг × ур чадварын коэф. × 60 − бусад хасалт × 60. Дадлага удирдах, хороо зэрэг ажил бүртгэлд ачаалал болж орох тул энд ДАВХАР хасахгүй.")
note(wsE, "A3", "Жишээ нэрс зохиомол. Хувь хүний ачааллын өгөгдлийг зөвхөн тухайн хүн ба шууд удирдлага харна; багийн түвшинд нэгтгэсэн өгөгдлийг нээлттэй харуулна.")
header(wsE, 5, 1, ["ID", "Нэр", "Албан тушаал", "Ажлын бүлэг", "FTE", "Ур чадварын коэф.", "Бусад хасалт (ц/7х)",
                   "Ээлжийн сан", "Таагүй ээлжийн өмнөх үлдэгдэл", "Чадавх (ц/7х)", "Чадавх (мин/7х)", "Тайлбар"], 54)
E0 = 6
for i, s in enumerate(STAFF):
    r = E0 + i
    put(wsE, "A%d" % r, s[0], F_BOLD)
    inp(wsE, "B%d" % r, s[1])
    inp(wsE, "C%d" % r, s[2])
    inp(wsE, "D%d" % r, s[3])
    inp(wsE, "E%d" % r, s[4], NUM2)
    inp(wsE, "F%d" % r, s[5], NUM2)
    inp(wsE, "G%d" % r, s[6], NUM1)
    inp(wsE, "H%d" % r, s[7])
    inp(wsE, "I%d" % r, s[8], '0;-0;0')
    put(wsE, "J%d" % r, "=MAX(0,E%d*P_AvailHrs*F%d-G%d)" % (r, r, r), fmt=NUM1, fill=FILL_OUT)
    put(wsE, "K%d" % r, "=J%d*60" % r, fmt=NUM0, fill=FILL_OUT)
    put(wsE, "L%d" % r, s[9], align=WRAP)
E1 = E0 + NS - 1
rr = E1 + 1
put(wsE, "D%d" % rr, "Нийт", F_BOLD)
put(wsE, "E%d" % rr, "=SUM(E%d:E%d)" % (E0, E1), F_BOLD, NUM2)
put(wsE, "J%d" % rr, "=SUM(J%d:J%d)" % (E0, E1), F_BOLD, NUM1)
put(wsE, "K%d" % rr, "=SUM(K%d:K%d)" % (E0, E1), F_BOLD, NUM0)
dv_list(wsE, "D%d:D%d" % (E0, E1), '"Эмч,Сувилагч,Асрагч,Захиргаа"')
dv_list(wsE, "H%d:H%d" % (E0, E1), '"Эмч,Сувилагч,Асрагч,Үгүй"')
dfte = DataValidation(type="decimal", operator="between", formula1="0", formula2="1", allow_blank=False)
dfte.error = "FTE 0–1 хооронд"
wsE.add_data_validation(dfte)
dfte.add("E%d:E%d" % (E0, E1))
dcf = DataValidation(type="decimal", operator="between", formula1="0.5", formula2="1.2", allow_blank=False)
dcf.error = "Ур чадварын коэф. 0.5–1.2 хооронд"
wsE.add_data_validation(dcf)
dcf.add("F%d:F%d" % (E0, E1))
wsE["F5"].comment = Comment("САНАЛ: шинэ төгсөгч / резидент 0.8, туршлагатай 1.0. Чадавхыг (хүлээгдэх гүйцэтгэлийг) бууруулна, ажлын стандарт минутыг биш.", "build")
name("Emp_ID", "Ажилтан", "$A$%d:$A$%d" % (E0, E1))
name("Emp_Name", "Ажилтан", "$B$%d:$B$%d" % (E0, E1))
name("Emp_Group", "Ажилтан", "$D$%d:$D$%d" % (E0, E1))
name("Emp_FTE", "Ажилтан", "$E$%d:$E$%d" % (E0, E1))
name("Emp_Pool", "Ажилтан", "$H$%d:$H$%d" % (E0, E1))
name("Emp_CapMin", "Ажилтан", "$K$%d:$K$%d" % (E0, E1))
wsE.freeze_panes = "C6"

# ======================================================================
# 5. Ажлын_бүртгэл
# ======================================================================
wsR = wb.create_sheet("Ажлын_бүртгэл")
widths(wsR, {"A": 7, "B": 9, "C": 9, "D": 16, "E": 9, "F": 44, "G": 13, "H": 9, "I": 10, "J": 11, "K": 16})
put(wsR, "A1", "Ажлын нэгдсэн бүртгэл — HIS-ээс автоматаар + эмнэлзүйн бус ажлыг гараар", F_TITLE, border=False)
note(wsR, "A2", "Оруулах: 7 хоног, ажилтны ID, ажлын код, тоо, эх сурвалж (цэнхэр). Бусад багана томьёо. Шинэ мөрийг хүснэгтийн дотор (сүүлийн мөрөөс өмнө) оруулбал томьёо, нэрлэсэн муж автоматаар өргөснө.")
note(wsR, "A3", "Хяналт: гараар бүртгэсэн мөрийн 5%-ийг сар бүр санамсаргүй түүвэрлэж баталгаажуулна (тоглох эрсдэлээс сэргийлэх).")
header(wsR, 5, 1, ["№", "7 хоног", "Ажилтны ID", "Нэр", "Ажлын код", "Ажлын төрөл", "Ангилал", "Тоо", "Стандарт мин", "Нийт мин", "Эх сурвалж"], 36)
R0 = 6
for i, (wk, pid, code, cnt, src) in enumerate(REG):
    r = R0 + i
    put(wsR, "A%d" % r, i + 1, fmt=NUM0)
    inp(wsR, "B%d" % r, wk, "0")
    inp(wsR, "C%d" % r, pid)
    put(wsR, "D%d" % r, '=IFERROR(INDEX(Emp_Name,MATCH(C%d,Emp_ID,0)),"? ID")' % r)
    inp(wsR, "E%d" % r, code)
    put(wsR, "F%d" % r, '=IFERROR(INDEX(Cat_Name,MATCH(E%d,Cat_Code,0)),"? код")' % r)
    put(wsR, "G%d" % r, '=IFERROR(INDEX(Cat_Class,MATCH(E%d,Cat_Code,0)),"")' % r)
    inp(wsR, "H%d" % r, cnt, NUM1 if isinstance(cnt, float) and cnt != int(cnt) else NUM0)
    put(wsR, "I%d" % r, "=IFERROR(INDEX(Cat_Min,MATCH(E%d,Cat_Code,0)),0)" % r, fmt=NUM0)
    put(wsR, "J%d" % r, "=H%d*I%d" % (r, r), fmt=NUM0, fill=FILL_OUT)
    inp(wsR, "K%d" % r, src)
R1 = R0 + len(REG) - 1
dv_list(wsR, "C%d:C%d" % (R0, R1 + 200), "=Emp_ID")
dv_list(wsR, "E%d:E%d" % (R0, R1 + 200), "=Cat_Code")
dv_list(wsR, "K%d:K%d" % (R0, R1 + 200), '"HIS,Гараар,Цагийн бүртгэл"')
dvw = DataValidation(type="whole", operator="between", formula1="1", formula2="53", allow_blank=True)
wsR.add_data_validation(dvw)
dvw.add("B%d:B%d" % (R0, R1 + 200))
name("Reg_Week", "Ажлын_бүртгэл", "$B$%d:$B$%d" % (R0, R1))
name("Reg_ID", "Ажлын_бүртгэл", "$C$%d:$C$%d" % (R0, R1))
name("Reg_Code", "Ажлын_бүртгэл", "$E$%d:$E$%d" % (R0, R1))
name("Reg_Class", "Ажлын_бүртгэл", "$G$%d:$G$%d" % (R0, R1))
name("Reg_Count", "Ажлын_бүртгэл", "$H$%d:$H$%d" % (R0, R1))
name("Reg_Min", "Ажлын_бүртгэл", "$J$%d:$J$%d" % (R0, R1))
put(wsR, "I%d" % (R1 + 1), "Нийт", F_BOLD)
put(wsR, "J%d" % (R1 + 1), "=SUM(J%d:J%d)" % (R0, R1), F_BOLD, NUM0)
wsR.freeze_panes = "A6"
wsR.auto_filter.ref = "A5:K%d" % R1

# ======================================================================
# 6. Ачаалал (ажилтан × 7 хоног)
# ======================================================================
wsL = wb.create_sheet("Ачаалал")
L0, L1 = 6, 6 + NS - 1
LRNG = lambda col: "$%s$%d:$%s$%d" % (col, L0, col, L1)
put(wsL, "A1", "Ачаалал ÷ чадавх — ажилтан × 7 хоног", F_TITLE, border=False)
note(wsL, "A2", "Харьцаа = ачаалал (стандарт мин) ÷ чадавх (мин). Бүс: <0.70 дутуу · 0.70–0.85 анхаарах ↓ · 0.85–1.10 хэвийн · 1.10–1.15 анхаарах ↑ · >1.15 хэт ачаалал (Параметр).")
note(wsL, "A3", "Нууцлал: энэ хуудсыг зөвхөн ахлах сувилагч, тасгийн эрхлэгч ба тухайн ажилтан харна; багийн самбарт Тэнцвэр_KPI ба Хураангуйг ашиглана.")
fixed = ["ID", "Нэр", "Албан тушаал", "Ажлын бүлэг", "Чадавх (мин/7х)"]
header(wsL, 5, 1, fixed, 48)
for c in range(1, 6):
    wsL.cell(row=4, column=c).fill = FILL_HDR
WCOL = {}   # week -> dict of column letters
for w in range(1, WEEKS + 1):
    c0 = 6 + (w - 1) * 5
    cols = dict(load=CL(c0), cap=CL(c0 + 1), ratio=CL(c0 + 2), status=CL(c0 + 3), top=CL(c0 + 4))
    WCOL[w] = cols
    wsL.merge_cells(start_row=4, start_column=c0, end_row=4, end_column=c0 + 4)
    c = wsL.cell(row=4, column=c0, value="%d-р 7 хоног" % w)
    c.font = F_HDR
    c.fill = FILL_HDR2 if w % 2 else FILL_HDR
    c.alignment = CENTER
    header(wsL, 5, c0, ["Ачаалал (мин)", "Чадавх (мин)", "Харьцаа", "Төлөв", "Топ-10%"], 48,
           FILL_HDR2 if w % 2 else FILL_HDR)
cP = 6 + WEEKS * 5          # тогтмол топ
PC_CNT, PC_FLAG = CL(cP), CL(cP + 1)
header(wsL, 5, cP, ["Топ-10%-д орсон 7 хоног", "Тогтмол топ (≥3/4)"], 48)
wsL.merge_cells(start_row=4, start_column=cP, end_row=4, end_column=cP + 1)
c = wsL.cell(row=4, column=cP, value="Давтамж")
c.font, c.fill, c.alignment = F_HDR, FILL_HDR, CENTER
# туслах багана
hc = cP + 3
HELP = {}
labels = []
for w in range(1, WEEKS + 1):
    HELP[("mad", w)] = CL(hc); labels.append("Σ|xᵢ−xⱼ| %d" % w); hc += 1
for w in range(1, WEEKS + 1):
    HELP[("ot", w)] = CL(hc); labels.append("Илүү цаг %d (ц)" % w); hc += 1
for w in range(1, WEEKS + 1):
    HELP[("tc", w)] = CL(hc); labels.append("Топ тоо ≤%d" % w); hc += 1
HELP["sel_ratio"] = CL(hc); labels.append("Сонгосон харьцаа"); hc += 1
HELP["prev_ratio"] = CL(hc); labels.append("Өмнөх 7х харьцаа"); hc += 1
HELP["sel_load"] = CL(hc); labels.append("Сонгосон ачаалал"); hc += 1
HELP["sel_cap"] = CL(hc); labels.append("Сонгосон чадавх"); hc += 1
h0 = cP + 3
header(wsL, 5, h0, labels, 48, PatternFill("solid", fgColor="7F7F7F"))
wsL.merge_cells(start_row=4, start_column=h0, end_row=4, end_column=hc - 1)
c = wsL.cell(row=4, column=h0, value="Туслах тооцоо (KPI-д ашиглана; засахгүй)")
c.font, c.fill, c.alignment = F_HDR, PatternFill("solid", fgColor="7F7F7F"), CENTER
wsL.row_dimensions[4].height = 20

for i, pid in enumerate(IDS):
    r = L0 + i
    er = E0 + i
    put(wsL, "A%d" % r, "='Ажилтан'!A%d" % er, F_LINK)
    put(wsL, "B%d" % r, "='Ажилтан'!B%d" % er, F_LINK)
    put(wsL, "C%d" % r, "='Ажилтан'!C%d" % er, F_LINK)
    put(wsL, "D%d" % r, "='Ажилтан'!D%d" % er, F_LINK)
    put(wsL, "E%d" % r, "='Ажилтан'!K%d" % er, F_LINK, NUM0)
    for w in range(1, WEEKS + 1):
        cl = WCOL[w]
        put(wsL, "%s%d" % (cl["load"], r), "=SUMIFS(Reg_Min,Reg_ID,$A%d,Reg_Week,%d)" % (r, w), fmt=NUM0)
        put(wsL, "%s%d" % (cl["cap"], r), "=$E%d" % r, fmt=NUM0)
        put(wsL, "%s%d" % (cl["ratio"], r), "=IF(%s%d=0,0,%s%d/%s%d)" % (cl["cap"], r, cl["load"], r, cl["cap"], r),
            fmt=NUM2, fill=FILL_OUT)
        x = "%s%d" % (cl["ratio"], r)
        put(wsL, "%s%d" % (cl["status"], r),
            '=IF(%s>P_Over,"Хэт ачаалал",IF(%s>P_BandHi,"Анхаарах ↑",IF(%s<P_Under,"Дутуу ачаалал",IF(%s<P_BandLo,"Анхаарах ↓","Хэвийн"))))' % (x, x, x, x),
            align=CENTER)
        rng = LRNG(cl["ratio"])
        put(wsL, "%s%d" % (cl["top"], r),
            "=IF(%s>=LARGE(%s,ROUNDUP(P_TopShare*COUNT(%s),0)),1,0)" % (x, rng, rng), fmt=TOPFMT, align=CENTER)
        # туслах
        put(wsL, "%s%d" % (HELP[("mad", w)], r), "=SUMPRODUCT(ABS(%s-%s))" % (x, rng), fmt=NUM3, fill=FILL_HELP)
        put(wsL, "%s%d" % (HELP[("ot", w)], r), '=SUMIFS(Reg_Count,Reg_ID,$A%d,Reg_Week,%d,Reg_Code,"T21")' % (r, w),
            fmt=NUM1, fill=FILL_HELP)
        tops = "+".join("%s%d" % (WCOL[k]["top"], r) for k in range(max(1, w - 3), w + 1))
        put(wsL, "%s%d" % (HELP[("tc", w)], r), "=" + tops, fmt=NUM0, fill=FILL_HELP)
    put(wsL, "%s%d" % (PC_CNT, r), "=%s%d" % (HELP[("tc", WEEKS)], r), fmt=NUM0, align=CENTER)
    put(wsL, "%s%d" % (PC_FLAG, r), '=IF(%s%d>=P_PersistK,"Тогтмол топ","-")' % (PC_CNT, r), align=CENTER)
    choose = lambda key: "CHOOSE(P_Week,%s)" % ",".join("%s%d" % (WCOL[k][key], r) for k in range(1, WEEKS + 1))
    put(wsL, "%s%d" % (HELP["sel_ratio"], r), "=" + choose("ratio"), fmt=NUM2, fill=FILL_HELP)
    put(wsL, "%s%d" % (HELP["prev_ratio"], r),
        "=IF(P_Week<=1,0,CHOOSE(P_Week,0,%s))" % ",".join("%s%d" % (WCOL[k]["ratio"], r) for k in range(1, WEEKS)),
        fmt=NUM2, fill=FILL_HELP)
    put(wsL, "%s%d" % (HELP["sel_load"], r), "=" + choose("load"), fmt=NUM0, fill=FILL_HELP)
    put(wsL, "%s%d" % (HELP["sel_cap"], r), "=" + choose("cap"), fmt=NUM0, fill=FILL_HELP)
# нийт мөр
rt = L1 + 1
put(wsL, "D%d" % rt, "Нийт / дундаж", F_BOLD)
put(wsL, "E%d" % rt, "=SUM(E%d:E%d)" % (L0, L1), F_BOLD, NUM0)
for w in range(1, WEEKS + 1):
    cl = WCOL[w]
    put(wsL, "%s%d" % (cl["load"], rt), "=SUM(%s%d:%s%d)" % (cl["load"], L0, cl["load"], L1), F_BOLD, NUM0)
    put(wsL, "%s%d" % (cl["cap"], rt), "=SUM(%s%d:%s%d)" % (cl["cap"], L0, cl["cap"], L1), F_BOLD, NUM0)
    put(wsL, "%s%d" % (cl["ratio"], rt), "=AVERAGE(%s%d:%s%d)" % (cl["ratio"], L0, cl["ratio"], L1), F_BOLD, NUM2)
widths(wsL, {"A": 6, "B": 15, "C": 24, "D": 10, "E": 10})
for w in range(1, WEEKS + 1):
    cl = WCOL[w]
    widths(wsL, {cl["load"]: 9, cl["cap"]: 9, cl["ratio"]: 8, cl["status"]: 13, cl["top"]: 7})
widths(wsL, {PC_CNT: 10, PC_FLAG: 12, CL(cP + 2): 2})
for k in range(h0, hc):
    wsL.column_dimensions[CL(k)].width = 10
# нөхцөлт формат
for w in range(1, WEEKS + 1):
    cl = WCOL[w]
    st = "%s%d:%s%d" % (cl["status"], L0, cl["status"], L1)
    f = "%s%d" % (cl["status"], L0)
    wsL.conditional_formatting.add(st, FormulaRule(formula=['%s="Хэт ачаалал"' % f], fill=FILL_R))
    wsL.conditional_formatting.add(st, FormulaRule(formula=['%s="Дутуу ачаалал"' % f], fill=FILL_B))
    wsL.conditional_formatting.add(st, FormulaRule(formula=['LEFT(%s,7)="Анхаара"' % f], fill=FILL_Y))
    wsL.conditional_formatting.add(st, FormulaRule(formula=['%s="Хэвийн"' % f], fill=FILL_G))
    tp = "%s%d:%s%d" % (cl["top"], L0, cl["top"], L1)
    wsL.conditional_formatting.add(tp, CellIsRule(operator="equal", formula=["1"], fill=FILL_Y))
wsL.conditional_formatting.add("%s%d:%s%d" % (PC_FLAG, L0, PC_FLAG, L1),
                               FormulaRule(formula=['%s%d="Тогтмол топ"' % (PC_FLAG, L0)], fill=FILL_R))
wsL.freeze_panes = "F6"

# ======================================================================
# 9. Ур_чадвар (KPI-аас өмнө үүсгэнэ — нэрлэсэн муж)
# ======================================================================
wsS = wb.create_sheet("Ур_чадвар")
S0 = 6
S1 = S0 + NS - 1
put(wsS, "A1", "Ур чадварын матриц ба bus factor (чухал ажил бүрт ≥3 чадварлаг хүн)", F_TITLE, border=False)
note(wsS, "A2", "Түвшин: 0 чадахгүй · 1 суралцаж буй · 2 бие даан хийнэ · 3 зааж сургана. Чадварлаг = ≥ P_SkillLvl (2). Чадварлаг хүн < P_BusMin (3) бол «нэг хүнээс хамаарах эрсдэл».")
note(wsS, "A3", "Хөндлөнгийн сургалтын төлөвлөгөөг доор бичнэ; сургалт дуусмагц түвшинг шинэчилнэ.")
header(wsS, 5, 1, ["ID", "Нэр"] + ["%s\n%s" % (c, n) for c, n in SKILLS], 66)
for i, pid in enumerate(IDS):
    r = S0 + i
    put(wsS, "A%d" % r, "='Ажилтан'!A%d" % (E0 + i), F_LINK)
    put(wsS, "B%d" % r, "='Ажилтан'!B%d" % (E0 + i), F_LINK)
    for j, lvl in enumerate(SKILL_M[pid]):
        inp(wsS, "%s%d" % (CL(3 + j), r), lvl, "0", align=CENTER)
sk_last = CL(2 + len(SKILLS))
dsk = DataValidation(type="whole", operator="between", formula1="0", formula2="3", allow_blank=True)
dsk.error = "0–3"
wsS.add_data_validation(dsk)
dsk.add("C%d:%s%d" % (S0, sk_last, S1))
for lvl, fill in [(0, FILL_HELP), (1, FILL_Y), (2, FILL_G), (3, PatternFill("solid", fgColor="A9D08E"))]:
    wsS.conditional_formatting.add("C%d:%s%d" % (S0, sk_last, S1),
                                   CellIsRule(operator="equal", formula=[str(lvl)], fill=fill))
rq = S1 + 2
put(wsS, "B%d" % rq, "Чадварлаг хүний тоо", F_BOLD)
put(wsS, "B%d" % (rq + 1), "Bus factor төлөв", F_BOLD)
put(wsS, "B%d" % (rq + 2), "Дутуу хүн (сургах)", F_BOLD)
put(wsS, "B%d" % (rq + 3), "Сургалтын төлөвлөгөө", F_BOLD)
for j, (code, _) in enumerate(SKILLS):
    col = CL(3 + j)
    put(wsS, "%s%d" % (col, rq), '=COUNTIF(%s%d:%s%d,">="&P_SkillLvl)' % (col, S0, col, S1), F_BOLD, NUM0, FILL_OUT, CENTER)
    put(wsS, "%s%d" % (col, rq + 1), '=IF(%s%d<P_BusMin,"Эрсдэл","OK")' % (col, rq), align=CENTER)
    put(wsS, "%s%d" % (col, rq + 2), "=MAX(0,P_BusMin-%s%d)" % (col, rq), fmt=NUM0, align=CENTER)
    inp(wsS, "%s%d" % (col, rq + 3), TRAIN_PLAN.get(code, ""), align=WRAP)
wsS.row_dimensions[rq + 3].height = 60
rngb = "C%d:%s%d" % (rq + 1, sk_last, rq + 1)
wsS.conditional_formatting.add(rngb, FormulaRule(formula=['C%d="Эрсдэл"' % (rq + 1)], fill=FILL_R))
wsS.conditional_formatting.add(rngb, FormulaRule(formula=['C%d="OK"' % (rq + 1)], fill=FILL_G))
put(wsS, "B%d" % (rq + 5), "Bus factor-ийн цоорхой (ажлын тоо)", F_BOLD)
put(wsS, "C%d" % (rq + 5), '=COUNTIF(C%d:%s%d,"<"&P_BusMin)' % (rq, sk_last, rq), F_BOLD, NUM0, FILL_OUT, CENTER)
name("K_BusGaps", "Ур_чадвар", "$C$%d" % (rq + 5))
widths(wsS, {"A": 6, "B": 26})
for j in range(len(SKILLS)):
    wsS.column_dimensions[CL(3 + j)].width = 13
wsS.freeze_panes = "C6"

# ======================================================================
# 10. RACI
# ======================================================================
wsA = wb.create_sheet("RACI")
A0 = 6
A1 = A0 + len(RACI) - 1
put(wsA, "A1", "RACI — процесс бүрт яг нэг «A» (эцсийн хариуцагч)", F_TITLE, border=False)
note(wsA, "A2", "R = гүйцэтгэгч · A = эцсийн хариуцагч (нэг л хүн/үүрэг) · A/R = хариуцаж, өөрөө гүйцэтгэнэ · C = зөвлөлдөх · I = мэдээлэл авах. Шалгалт: мөр бүрт A яг 1, R ≥1.")
note(wsA, "A3", "Just Culture: тохиолдлыг эхлээд системийн шалтгаанаар (ачаалал, хуваарилалт, сургалт) шинжилнэ; хувь хүний хариуцлагыг зөвхөн эрсдэлтэй / хайхрамжгүй үйлдэлд.")
nr = len(RACI_ROLES)
rl = CL(1 + nr)
header(wsA, 5, 1, ["Процесс"] + RACI_ROLES + ["A тоо", "R тоо", "Шалгалт"], 48)
for i, (proc, vals) in enumerate(RACI):
    r = A0 + i
    put(wsA, "A%d" % r, proc, align=WRAP)
    for j, v in enumerate(vals):
        inp(wsA, "%s%d" % (CL(2 + j), r), v if v else None, align=CENTER)
    rng = "B%d:%s%d" % (r, rl, r)
    put(wsA, "%s%d" % (CL(2 + nr), r), '=COUNTIF(%s,"A")+COUNTIF(%s,"A/R")' % (rng, rng), fmt=NUM0, align=CENTER)
    put(wsA, "%s%d" % (CL(3 + nr), r), '=COUNTIF(%s,"R")+COUNTIF(%s,"A/R")' % (rng, rng), fmt=NUM0, align=CENTER)
    put(wsA, "%s%d" % (CL(4 + nr), r),
        '=IF(AND(%s%d=1,%s%d>=1),"OK",IF(%s%d<>1,"Алдаа: A="&%s%d,"Алдаа: R алга"))' % (
            CL(2 + nr), r, CL(3 + nr), r, CL(2 + nr), r, CL(2 + nr), r), align=CENTER)
dv_list(wsA, "B%d:%s%d" % (A0, rl, A1), '"R,A,A/R,C,I"')
chk = "%s%d:%s%d" % (CL(4 + nr), A0, CL(4 + nr), A1)
wsA.conditional_formatting.add(chk, FormulaRule(formula=['%s%d="OK"' % (CL(4 + nr), A0)], fill=FILL_G))
wsA.conditional_formatting.add(chk, FormulaRule(formula=['LEFT(%s%d,5)="Алдаа"' % (CL(4 + nr), A0)], fill=FILL_R))
put(wsA, "A%d" % (A1 + 1), "Алдаатай мөрийн тоо", F_BOLD)
put(wsA, "%s%d" % (CL(4 + nr), A1 + 1), '=COUNTIF(%s,"<>OK")' % chk, F_BOLD, NUM0, FILL_OUT, CENTER)
name("K_RaciErr", "RACI", "$%s$%d" % (CL(4 + nr), A1 + 1))
widths(wsA, {"A": 46})
for j in range(nr):
    wsA.column_dimensions[CL(2 + j)].width = 11
widths(wsA, {CL(2 + nr): 7, CL(3 + nr): 7, CL(4 + nr): 14})
# Ээлжлэх үүргийн хуваарь
rr0 = A1 + 4
section(wsA, "A%d" % rr0, "Ээлжлэх багийн үүрэг — 2-р 7 хоногоос дугуй (round-robin) зарчмаар")
note(wsA, "A%d" % (rr0 + 1), "Сан (цэнхэр)-д байгаа хүмүүсийн дунд 7 хоног бүр дараагийн хүнд шилжинэ; үүрэг бүр өөр офсеттэй тул нэг хүнд нэг 7 хоногт 2 үүрэг давхцахгүй. Сайн дурын зарчмыг орлоно (Babcock et al. 2017).")
header(wsA, rr0 + 2, 1, ["Сангийн ID", "Сангийн нэр"], 30)
pool0 = rr0 + 3
for k, pid in enumerate(ROT_POOL):
    inp(wsA, "A%d" % (pool0 + k), pid)
    put(wsA, "B%d" % (pool0 + k), '=IFERROR(INDEX(Emp_Name,MATCH(A%d,Emp_ID,0)),"")' % (pool0 + k))
pool1 = pool0 + len(ROT_POOL) - 1
dv_list(wsA, "A%d:A%d" % (pool0, pool1), "=Emp_ID")
name("Rot_Pool", "RACI", "$A$%d:$A$%d" % (pool0, pool1))
# хуваарь: баруун талд
rc0 = 4
put(wsA, "%s%d" % (CL(rc0), rr0 + 2), "Үүрэг", F_HDR, fill=FILL_HDR, align=CENTER)
put(wsA, "%s%d" % (CL(rc0 + 1), rr0 + 2), "Офсет", F_HDR, fill=FILL_HDR, align=CENTER)
RW = list(range(2, 10))
for k, wk in enumerate(RW):
    put(wsA, "%s%d" % (CL(rc0 + 2 + k), rr0 + 2), "%d-р 7х" % wk, F_HDR, fill=FILL_HDR, align=CENTER)
for d, (duty, off, code, n) in enumerate(ROT_DUTIES):
    r = rr0 + 3 + d
    put(wsA, "%s%d" % (CL(rc0), r), duty, align=WRAP)
    inp(wsA, "%s%d" % (CL(rc0 + 1), r), off, "0", align=CENTER)
    for k, wk in enumerate(RW):
        put(wsA, "%s%d" % (CL(rc0 + 2 + k), r),
            "=INDEX(Rot_Pool,MOD(%d-2+$%s%d,COUNTA(Rot_Pool))+1)" % (wk, CL(rc0 + 1), r), align=CENTER)
wsA.freeze_panes = "B6"

# ======================================================================
# 11. Шударга_хуваарь
# ======================================================================
wsF = wb.create_sheet("Шударга_хуваарь")
F0, F1 = 7, 7 + NS - 1
put(wsF, "A1", "Шударга хуваарь — шөнө, амралтын өдөр, баярын ээлж; хуримтлагдсан үлдэгдэл шилжинэ", F_TITLE, border=False)
note(wsF, "A2", "Нэгж = шөнө × P_WNight + амралтын өдөр × P_WWeekend + баяр × P_WHoliday. Шударга хувь = сангийн нийт нэгж × (FTE ÷ сангийн FTE). Үлдэгдэл = өмнөх үлдэгдэл + хуримтлагдсан нэгж − шударга хувь.")
note(wsF, "A3", "Алгоритм (санал): дараагийн таагүй ээлжийг тухайн сангийн хамгийн СӨРӨГ үлдэгдэлтэй хүнд санал болгоно; хугацааны төгсгөлийн үлдэгдэл дараагийн үе рүү шилжинэ (carry-over).")
fixedF = ["ID", "Нэр", "Ээлжийн сан", "FTE", "Өмнөх үлдэгдэл"]
header(wsF, 6, 1, fixedF, 48)
blocks = [("Шөнө", "T18"), ("Амралтын өдөр", "T19"), ("Баяр", "T20")]
FC = {}
col = 6
for bname, code in blocks:
    wsF.merge_cells(start_row=5, start_column=col, end_row=5, end_column=col + WEEKS - 1)
    c = wsF.cell(row=5, column=col, value=bname + " (тоо)")
    c.font, c.fill, c.alignment = F_HDR, FILL_HDR2, CENTER
    header(wsF, 6, col, ["%d-р 7х" % w for w in range(1, WEEKS + 1)], 48, FILL_HDR2)
    for w in range(1, WEEKS + 1):
        FC[(code, w)] = CL(col + w - 1)
    col += WEEKS
for bname, key in [("Нэгж (7 хоногт)", "u"), ("Хуримтлагдсан нэгж", "c"), ("Үлдэгдэл (+ илүү / − дутуу)", "b")]:
    wsF.merge_cells(start_row=5, start_column=col, end_row=5, end_column=col + WEEKS - 1)
    c = wsF.cell(row=5, column=col, value=bname)
    c.font, c.fill, c.alignment = F_HDR, FILL_HDR, CENTER
    header(wsF, 6, col, ["%d-р 7х" % w for w in range(1, WEEKS + 1)], 48)
    for w in range(1, WEEKS + 1):
        FC[(key, w)] = CL(col + w - 1)
    col += WEEKS
header(wsF, 6, col, ["Нийт шөнө", "Нийт амралтын өдөр", "Нийт баяр"], 48)
FC["tn"], FC["twe"], FC["th"] = CL(col), CL(col + 1), CL(col + 2)
for i, pid in enumerate(IDS):
    r = F0 + i
    er = E0 + i
    put(wsF, "A%d" % r, "='Ажилтан'!A%d" % er, F_LINK)
    put(wsF, "B%d" % r, "='Ажилтан'!B%d" % er, F_LINK)
    put(wsF, "C%d" % r, "='Ажилтан'!H%d" % er, F_LINK)
    put(wsF, "D%d" % r, "='Ажилтан'!E%d" % er, F_LINK, NUM2)
    put(wsF, "E%d" % r, "='Ажилтан'!I%d" % er, F_LINK, '0;-0;0')
    for _, code in blocks:
        for w in range(1, WEEKS + 1):
            put(wsF, "%s%d" % (FC[(code, w)], r),
                '=SUMIFS(Reg_Count,Reg_ID,$A%d,Reg_Week,%d,Reg_Code,"%s")' % (r, w, code), fmt=NUM0, align=CENTER)
    for w in range(1, WEEKS + 1):
        put(wsF, "%s%d" % (FC[("u", w)], r), "=%s%d*P_WNight+%s%d*P_WWeekend+%s%d*P_WHoliday" % (
            FC[("T18", w)], r, FC[("T19", w)], r, FC[("T20", w)], r), fmt=NUM1, align=CENTER)
        put(wsF, "%s%d" % (FC[("c", w)], r),
            "=%s%d" % (FC[("u", w)], r) if w == 1 else "=%s%d+%s%d" % (FC[("c", w - 1)], r, FC[("u", w)], r),
            fmt=NUM1, align=CENTER)
        cc = FC[("c", w)]
        put(wsF, "%s%d" % (FC[("b", w)], r),
            '=IF($C%d="Үгүй","",$E%d+%s%d-SUMIFS(%s$%d:%s$%d,$C$%d:$C$%d,$C%d)*$D%d/SUMIFS($D$%d:$D$%d,$C$%d:$C$%d,$C%d))' % (
                r, r, cc, r, cc, F0, cc, F1, F0, F1, r, r, F0, F1, F0, F1, r),
            fmt='+0.0;-0.0;0.0', fill=FILL_OUT, align=CENTER)
    put(wsF, "%s%d" % (FC["tn"], r), "=SUM(%s%d:%s%d)" % (FC[("T18", 1)], r, FC[("T18", WEEKS)], r), fmt=NUM0, align=CENTER)
    put(wsF, "%s%d" % (FC["twe"], r), "=SUM(%s%d:%s%d)" % (FC[("T19", 1)], r, FC[("T19", WEEKS)], r), fmt=NUM0, align=CENTER)
    put(wsF, "%s%d" % (FC["th"], r), "=SUM(%s%d:%s%d)" % (FC[("T20", 1)], r, FC[("T20", WEEKS)], r), fmt=NUM0, align=CENTER)
brng = "%s%d:%s%d" % (FC[("b", 1)], F0, FC[("b", WEEKS)], F1)
f0 = "%s%d" % (FC[("b", 1)], F0)
wsF.conditional_formatting.add(brng, FormulaRule(formula=['AND(ISNUMBER(%s),ABS(%s)>P_SDR)' % (f0, f0)], fill=FILL_R))
wsF.conditional_formatting.add(brng, FormulaRule(formula=['AND(ISNUMBER(%s),ABS(%s)>P_SDG)' % (f0, f0)], fill=FILL_Y))
rt = F1 + 1
put(wsF, "B%d" % rt, "Хамгийн их |үлдэгдэл|", F_BOLD)
for w in range(1, WEEKS + 1):
    b = FC[("b", w)]
    put(wsF, "%s%d" % (b, rt), "=MAX(MAX(%s%d:%s%d),-MIN(%s%d:%s%d))" % (b, F0, b, F1, b, F0, b, F1),
        F_BOLD, NUM1, FILL_OUT, CENTER)
    name("K_SD%d" % w, "Шударга_хуваарь", "$%s$%d" % (b, rt))
# сонгосон 7 хоногийн үлдэгдэл ба түлхүүр (туслах)
FC["sel"], FC["key"] = CL(col + 3), CL(col + 4)
header(wsF, 6, col + 3, ["Сонгосон 7х үлдэгдэл", "Түлхүүр"], 48, PatternFill("solid", fgColor="7F7F7F"))
for i in range(NS):
    r = F0 + i
    put(wsF, "%s%d" % (FC["sel"], r), "=CHOOSE(P_Week,%s)" % ",".join("%s%d" % (FC[("b", w)], r) for w in range(1, WEEKS + 1)),
        fmt='+0.0;-0.0;0.0', fill=FILL_HELP, align=CENTER)
    put(wsF, "%s%d" % (FC["key"], r), '=IF(%s%d="","",$C%d&"|"&TEXT(%s%d,"0.000"))' % (FC["sel"], r, r, FC["sel"], r),
        fill=FILL_HELP)
rs = rt + 3
section(wsF, "A%d" % rs, "Дараагийн таагүй ээлжийг хэнд санал болгох (сонгосон 7 хоногийн үлдэгдлээр)")
header(wsF, rs + 1, 1, ["Сан", "Хамгийн бага үлдэгдэл", "Санал болгох ID", "Нэр"], 36)
selr = "$%s$%d:$%s$%d" % (FC["sel"], F0, FC["sel"], F1)
keyr = "$%s$%d:$%s$%d" % (FC["key"], F0, FC["key"], F1)
for k, pool in enumerate(["Эмч", "Сувилагч", "Асрагч"]):
    r = rs + 2 + k
    put(wsF, "A%d" % r, pool, F_BOLD)
    put(wsF, "B%d" % r, "=_xlfn.MINIFS(%s,$C$%d:$C$%d,A%d)" % (selr, F0, F1, r), fmt='+0.0;-0.0;0.0', align=CENTER)
    put(wsF, "C%d" % r, '=IFERROR(INDEX($A$%d:$A$%d,MATCH(A%d&"|"&TEXT(B%d,"0.000"),%s,0)),"")' % (F0, F1, r, r, keyr),
        align=CENTER)
    put(wsF, "D%d" % r, '=IFERROR(INDEX(Emp_Name,MATCH(C%d,Emp_ID,0)),"")' % r)
widths(wsF, {"A": 6, "B": 15, "C": 11, "D": 6, "E": 9})
for k in range(6, col + 3):
    wsF.column_dimensions[CL(k)].width = 7.5
wsF.column_dimensions[FC["sel"]].width = 10
wsF.column_dimensions[FC["key"]].width = 14
for k in (FC["tn"], FC["twe"], FC["th"]):
    wsF.column_dimensions[k].width = 10
wsF.freeze_panes = "C7"

# ======================================================================
# 7. Тэнцвэр_KPI
# ======================================================================
wsK = wb.create_sheet("Тэнцвэр_KPI")
K0 = 6
K1 = K0 + WEEKS - 1
put(wsK, "A1", "Тэнцвэрийн KPI — нэгж × 7 хоног (чадавхад тохируулсан ачааллын харьцаан дээр)", F_TITLE, border=False)
note(wsK, "A2", "Ногоон / шар / улаан босго Параметр хуудсанд. Зорилго нь ИЖИЛ ГАРЦ биш, чадавхтай харьцуулсан ЖИГД АЧААЛАЛ. Бага N (<10) үед Gini-г n/(n−1)-ээр засаж болно.")
KH = ["Нэгж", "7 хоног", "Эхлэх огноо", "N", "Нийт ачаалал (ц)", "Нэгжийн ашиглалт", "Дундаж харьцаа",
      "Gini", "CV", "Max ÷ дундаж", "⌈√N⌉", "Топ-√N хувь", "Price индекс", "Илүү цаг нийт (ц)",
      "Илүү цаг: топ-10% хувь", "Тогтмол топ (хүн)", "Хэт ачаалал >1.15 (хүн)", "Дутуу <0.70 (хүн)",
      "Таагүй ээлж: max |зөрүү|", "Ерөнхий төлөв"]
header(wsK, 5, 1, KH, 54)
KC = {h: CL(i + 1) for i, h in enumerate(KH)}
for w in range(1, WEEKS + 1):
    r = K0 + w - 1
    cl = WCOL[w]
    rng = "'Ачаалал'!%s" % LRNG(cl["ratio"])
    put(wsK, "A%d" % r, "=P_Unit")
    put(wsK, "B%d" % r, w, fmt="0", align=CENTER)
    put(wsK, "C%d" % r, "=P_Start+7*(B%d-1)" % r, fmt=DATE, align=CENTER)
    put(wsK, "D%d" % r, "=COUNT(%s)" % rng, fmt=NUM0, align=CENTER)
    put(wsK, "E%d" % r, "=SUM('Ачаалал'!%s)/60" % LRNG(cl["load"]), fmt=NUM0)
    put(wsK, "F%d" % r, "=SUM('Ачаалал'!%s)/SUM('Ачаалал'!%s)" % (LRNG(cl["load"]), LRNG(cl["cap"])), fmt=PCT)
    put(wsK, "G%d" % r, "=AVERAGE(%s)" % rng, fmt=NUM2)
    put(wsK, "H%d" % r, "=SUM('Ачаалал'!%s)/(2*D%d^2*G%d)" % (LRNG(HELP[("mad", w)]), r, r), F_BOLD, NUM3)
    put(wsK, "I%d" % r, "=STDEVP(%s)/G%d" % (rng, r), F_BOLD, NUM3)
    put(wsK, "J%d" % r, "=MAX(%s)/G%d" % (rng, r), F_BOLD, NUM2)
    put(wsK, "K%d" % r, "=ROUNDUP(SQRT(D%d),0)" % r, fmt=NUM0, align=CENTER)
    lg = "LARGE(%s,K%d)" % (rng, r)
    put(wsK, "L%d" % r, '=(SUMIF(%s,">"&%s)+(K%d-COUNTIF(%s,">"&%s))*%s)/SUM(%s)' % (rng, lg, r, rng, lg, lg, rng),
        fmt=PCT)
    put(wsK, "M%d" % r, "=L%d/(K%d/D%d)" % (r, r, r), F_BOLD, NUM2)
    ot = "'Ачаалал'!%s" % LRNG(HELP[("ot", w)])
    put(wsK, "N%d" % r, "=SUM(%s)" % ot, fmt=NUM1)
    k10 = "ROUNDUP(P_TopShare*D%d,0)" % r
    lo = "LARGE(%s,%s)" % (ot, k10)
    put(wsK, "O%d" % r, '=IF(N%d=0,0,(SUMIF(%s,">"&%s)+(%s-COUNTIF(%s,">"&%s))*%s)/N%d)' % (
        r, ot, lo, k10, ot, lo, lo, r), F_BOLD, PCT)
    put(wsK, "P%d" % r, '=COUNTIF(\'Ачаалал\'!%s,">="&P_PersistK)' % LRNG(HELP[("tc", w)]), F_BOLD, NUM0, align=CENTER)
    put(wsK, "Q%d" % r, '=COUNTIF(%s,">"&P_Over)' % rng, fmt=NUM0, align=CENTER)
    put(wsK, "R%d" % r, '=COUNTIF(%s,"<"&P_Under)' % rng, fmt=NUM0, align=CENTER)
    put(wsK, "S%d" % r, "=K_SD%d" % w, F_LINK, NUM1, align=CENTER)
    red = "OR(H{r}>P_GiniR,I{r}>P_CVR,J{r}>P_MMR,M{r}>P_PriceR,O{r}>P_OTR,P{r}>=P_PersistR,S{r}>P_SDR)".format(r=r)
    yel = "OR(H{r}>=P_GiniG,I{r}>=P_CVG,J{r}>=P_MMG,M{r}>P_PriceG,O{r}>P_OTG,P{r}>=1,S{r}>P_SDG)".format(r=r)
    put(wsK, "T%d" % r, '=IF(%s,"Улаан",IF(%s,"Шар","Ногоон"))' % (red, yel), F_BOLD, align=CENTER)
# RAG нөхцөлт формат
rag_cf(wsK, "H%d:H%d" % (K0, K1), "{c}<P_GiniG", "{c}>P_GiniR", "H%d" % K0)
rag_cf(wsK, "I%d:I%d" % (K0, K1), "{c}<P_CVG", "{c}>P_CVR", "I%d" % K0)
rag_cf(wsK, "J%d:J%d" % (K0, K1), "{c}<P_MMG", "{c}>P_MMR", "J%d" % K0)
rag_cf(wsK, "M%d:M%d" % (K0, K1), "{c}<=P_PriceG", "{c}>P_PriceR", "M%d" % K0)
rag_cf(wsK, "O%d:O%d" % (K0, K1), "{c}<=P_OTG", "{c}>P_OTR", "O%d" % K0)
rag_cf(wsK, "P%d:P%d" % (K0, K1), "{c}=0", "{c}>=P_PersistR", "P%d" % K0)
rag_cf(wsK, "S%d:S%d" % (K0, K1), "{c}<=P_SDG", "{c}>P_SDR", "S%d" % K0)
tr = "T%d:T%d" % (K0, K1)
wsK.conditional_formatting.add(tr, FormulaRule(formula=['T%d="Улаан"' % K0], fill=FILL_R))
wsK.conditional_formatting.add(tr, FormulaRule(formula=['T%d="Шар"' % K0], fill=FILL_Y))
wsK.conditional_formatting.add(tr, FormulaRule(formula=['T%d="Ногоон"' % K0], fill=FILL_G))
for k, h in enumerate(KH):
    wsK.column_dimensions[CL(k + 1)].width = 10
widths(wsK, {"A": 20, "C": 11, "T": 11})
# бүтцийн үзүүлэлт
rb = K1 + 2
section(wsK, "A%d" % rb, "Бүтцийн үзүүлэлт (одоогийн байдал)")
put(wsK, "A%d" % (rb + 1), "Bus factor-ийн цоорхой (≥3 чадварлаг хүнгүй чухал ажил)")
put(wsK, "H%d" % (rb + 1), "=K_BusGaps", F_LINK, NUM0, FILL_OUT, CENTER)
put(wsK, "A%d" % (rb + 2), "RACI алдаа (A ≠ 1 эсвэл R байхгүй процесс)")
put(wsK, "H%d" % (rb + 2), "=K_RaciErr", F_LINK, NUM0, FILL_OUT, CENTER)
wsK.conditional_formatting.add("H%d:H%d" % (rb + 1, rb + 2), CellIsRule(operator="greaterThan", formula=["0"], fill=FILL_Y))
wsK.conditional_formatting.add("H%d:H%d" % (rb + 1, rb + 2), CellIsRule(operator="equal", formula=["0"], fill=FILL_G))
# KPI тодорхойлолт
rd = rb + 5
section(wsK, "A%d" % rd, "KPI-ийн тодорхойлолт, босго, арга хэмжээ (бүгд САНАЛ)")
header(wsK, rd + 1, 1, ["KPI"], 30)
wsK.merge_cells(start_row=rd + 1, start_column=2, end_row=rd + 1, end_column=7)
wsK.merge_cells(start_row=rd + 1, start_column=8, end_row=rd + 1, end_column=9)
wsK.merge_cells(start_row=rd + 1, start_column=10, end_row=rd + 1, end_column=11)
wsK.merge_cells(start_row=rd + 1, start_column=12, end_row=rd + 1, end_column=20)
for c_, t in [(2, "Томьёо"), (8, "Ногоон"), (10, "Улаан"), (12, "Арга хэмжээ (улаан / шар үед)")]:
    cc = wsK.cell(row=rd + 1, column=c_, value=t)
    cc.font, cc.fill, cc.alignment = F_HDR, FILL_HDR, CENTER
DEFS = [
    ("Gini", "Σᵢ Σⱼ |xᵢ − xⱼ| ÷ (2 N² μ); x = ачааллын харьцаа", '="<"&TEXT(P_GiniG,"0.00")', '=">"&TEXT(P_GiniR,"0.00")', "Хуваарилах дүрэм, ээлжлэх хуваарийг шалгах; хэнд төвлөрснийг Ачаалал хуудсаар харах"),
    ("CV", "σ ÷ μ (STDEVP ÷ AVERAGE)", '="<"&TEXT(P_CVG,"0.00")', '=">"&TEXT(P_CVR,"0.00")', "Хүндийн оноогоор хуваарилалтыг шалгах"),
    ("Max ÷ дундаж", "MAX(x) ÷ μ", '="<"&TEXT(P_MMG,"0.00")', '=">"&TEXT(P_MMR,"0.00")', "Хамгийн их ачаалалтай хүнийг тэр 7 хоногт нь хөнгөвчлөх"),
    ("Price индекс", "(топ ⌈√N⌉ хүний Σx ÷ Σx) ÷ (⌈√N⌉ ÷ N)", '="≤"&TEXT(P_PriceG,"0.00")', '=">"&TEXT(P_PriceR,"0.00")', "Цөөн хүнд төвлөрсөн ажлыг (ялангуяа үл харагдах) ээлжлэх хуваарь руу шилжүүлэх"),
    ("Илүү цагийн төвлөрөл", "топ ⌈10% × N⌉ хүний илүү цаг ÷ нийт илүү цаг", '="≤"&TEXT(P_OTG,"0%")', '=">"&TEXT(P_OTR,"0%")', "Илүү цагийг шударга хуваарийн алгоритмаар ээлжлэх"),
    ("Тогтмол топ", "сүүлийн 4 долоо хоногт топ-10%-д ≥3 удаа орсон хүний тоо", '="0"', '="≥"&P_PersistR', "Бүтцийн шалтгаан (үүрэг, ур чадвар) хайх; «баатрын соёл»"),
    ("Таагүй ээлжийн зөрүү", "max |үлдэгдэл| (шударга хувиас)", '="≤"&P_SDG', '=">"&P_SDR', "Дараагийн ээлжийг хамгийн сөрөг үлдэгдэлтэй хүнд"),
]
for k, (kp, fml, g, rd_, act) in enumerate(DEFS):
    r = rd + 2 + k
    put(wsK, "A%d" % r, kp, F_BOLD)
    wsK.merge_cells(start_row=r, start_column=2, end_row=r, end_column=7)
    put(wsK, "B%d" % r, fml, align=WRAP)
    wsK.merge_cells(start_row=r, start_column=8, end_row=r, end_column=9)
    put(wsK, "H%d" % r, g, align=CENTER, fill=FILL_G)
    wsK.merge_cells(start_row=r, start_column=10, end_row=r, end_column=11)
    put(wsK, "J%d" % r, rd_, align=CENTER, fill=FILL_R)
    wsK.merge_cells(start_row=r, start_column=12, end_row=r, end_column=20)
    put(wsK, "L%d" % r, act, align=WRAP)
    wsK.row_dimensions[r].height = 28
wsK.freeze_panes = "C6"

# ======================================================================
# 12. Дахин_хуваарилах
# ======================================================================
wsD = wb.create_sheet("Дахин_хуваарилах")
put(wsD, "A1", "Дахин хуваарилах жагсаалт (автомат) — сонгосон 7 хоногоор", F_TITLE, border=False)
put(wsD, "A2", '="Сонгосон 7 хоног: "&P_Week&" · Хэт ачаалал: харьцаа > "&TEXT(P_Over,"0.00")&" дараалсан 2 долоо хоног · Дутуу: < "&TEXT(P_Under,"0.00")&" · Зорилтот харьцаа "&TEXT(P_Target,"0.00")',
    F_NOTE, border=False)
note(wsD, "A3", "Анхдагчаар шийтгэлгүй: шалтгааныг (ур чадвар, ажил хуримтлуулах, зайлсхийх, хуваарилалтын алдаа, өвчин) тодорхойлж, системийг засна. Шалтгаан, арга хэмжээ, хариуцагч баганыг (цэнхэр) ахлах сувилагч бөглөнө.")
# туслах хүснэгт (доор)
HD0 = 32
HD1 = HD0 + NS - 1
section(wsD, "A%d" % (HD0 - 2), "Туслах хүснэгт — бүх ажилтан (засахгүй)")
header(wsD, HD0 - 1, 1, ["ID", "Нэр", "Бүлэг", "Харьцаа (сонгосон)", "Харьцаа (өмнөх)", "Ачаалал (мин)", "Чадавх (мин)",
                          "Хэт ачаалал", "Дутуу", "Шилжүүлэх мин", "Нэмэх мин", "Сул чадавх (мин)", "Түлхүүр",
                          "Хэт №", "Дутуу №"], 42, PatternFill("solid", fgColor="7F7F7F"))
for i in range(NS):
    r = HD0 + i
    lr = L0 + i
    put(wsD, "A%d" % r, "='Ачаалал'!A%d" % lr, F_LINK)
    put(wsD, "B%d" % r, "='Ачаалал'!B%d" % lr, F_LINK)
    put(wsD, "C%d" % r, "='Ачаалал'!D%d" % lr, F_LINK)
    put(wsD, "D%d" % r, "='Ачаалал'!%s%d" % (HELP["sel_ratio"], lr), F_LINK, NUM2)
    put(wsD, "E%d" % r, "='Ачаалал'!%s%d" % (HELP["prev_ratio"], lr), F_LINK, NUM2)
    put(wsD, "F%d" % r, "='Ачаалал'!%s%d" % (HELP["sel_load"], lr), F_LINK, NUM0)
    put(wsD, "G%d" % r, "='Ачаалал'!%s%d" % (HELP["sel_cap"], lr), F_LINK, NUM0)
    put(wsD, "H%d" % r, "=IF(AND(D%d>P_Over,OR(P_Week=1,E%d>P_Over)),1,0)" % (r, r), fmt=NUM0, align=CENTER)
    put(wsD, "I%d" % r, "=IF(D%d<P_Under,1,0)" % r, fmt=NUM0, align=CENTER)
    put(wsD, "J%d" % r, "=IF(H%d=1,ROUND(F%d-P_Target*G%d,-1),0)" % (r, r, r), fmt=NUM0)
    put(wsD, "K%d" % r, "=IF(I%d=1,ROUND(P_Target*G%d-F%d,-1),0)" % (r, r, r), fmt=NUM0)
    put(wsD, "L%d" % r, "=P_Target*G%d-F%d" % (r, r), fmt=NUM0)
    put(wsD, "M%d" % r, '=C%d&"|"&ROUND(L%d,0)' % (r, r))
    put(wsD, "N%d" % r, "=IF(H%d=1,COUNTIF($H$%d:H%d,1),\"\")" % (r, HD0, r), fmt=NUM0, align=CENTER)
    put(wsD, "O%d" % r, "=IF(I%d=1,COUNTIF($I$%d:I%d,1),\"\")" % (r, HD0, r), fmt=NUM0, align=CENTER)
    for c_ in "HIJKLMNO":
        wsD["%s%d" % (c_, r)].fill = FILL_HELP
# жагсаалт 1: хэт ачаалал
NL = 8
section(wsD, "A5", "1. Хэт ачаалалтай → ажил шилжүүлэх / нөхөн ажилтан")
header(wsD, 6, 1, ["#", "ID", "Нэр", "Харьцаа (өмнөх)", "Харьцаа (сонгосон)", "Шилжүүлэх мин/7х",
                   "Санал: хүлээн авагч (ижил бүлэг, сул чадавх их)", "Хүлээн авагчийн сул чадавх (мин)",
                   "Шалтгаан", "Арга хэмжээ", "Хариуцагч"], 48)
H_ = "$%s$%d:$%s$%d"
for k in range(1, NL + 1):
    r = 6 + k
    put(wsD, "A%d" % r, k, fmt="0", align=CENTER)
    m = "MATCH(%d,$N$%d:$N$%d,0)" % (k, HD0, HD1)
    put(wsD, "B%d" % r, '=IFERROR(INDEX($A$%d:$A$%d,%s),"")' % (HD0, HD1, m), F_BOLD)
    put(wsD, "C%d" % r, '=IFERROR(INDEX($B$%d:$B$%d,%s),"")' % (HD0, HD1, m))
    put(wsD, "D%d" % r, '=IFERROR(INDEX($E$%d:$E$%d,%s),"")' % (HD0, HD1, m), fmt=NUM2)
    put(wsD, "E%d" % r, '=IFERROR(INDEX($D$%d:$D$%d,%s),"")' % (HD0, HD1, m), fmt=NUM2, fill=FILL_R)
    put(wsD, "F%d" % r, '=IFERROR(INDEX($J$%d:$J$%d,%s),"")' % (HD0, HD1, m), F_BOLD, NUM0)
    grp = "INDEX($C$%d:$C$%d,%s)" % (HD0, HD1, m)
    mx = "_xlfn.MAXIFS($L$%d:$L$%d,$C$%d:$C$%d,%s)" % (HD0, HD1, HD0, HD1, grp)
    put(wsD, "H%d" % r, '=IFERROR(%s,"")' % mx, fmt=NUM0)
    put(wsD, "G%d" % r,
        '=IFERROR(IF(H%d<=0,"Багт сул чадавх алга → нөөц / түр ажилтан",INDEX($A$%d:$A$%d,MATCH(%s&"|"&ROUND(H%d,0),$M$%d:$M$%d,0))&" "&INDEX($B$%d:$B$%d,MATCH(%s&"|"&ROUND(H%d,0),$M$%d:$M$%d,0))),"")' % (
            r, HD0, HD1, grp, r, HD0, HD1, HD0, HD1, grp, r, HD0, HD1), align=WRAP)
    inp(wsD, "I%d" % r, "Ур чадвар / үүргийн хуваарилалт" if k == 1 else None)
    inp(wsD, "J%d" % r, "Хүндийн 30–40 оноог хүлээн авагчид; ээлжийн хуваарийн ажлыг E09-тэй хуваах (C07 сургалт)" if k == 1 else None, align=WRAP)
    inp(wsD, "K%d" % r, "Тасгийн эрхлэгч" if k == 1 else None)
# жагсаалт 2: дутуу ачаалал
r2 = 7 + NL + 2
section(wsD, "A%d" % r2, "2. Дутуу ачаалалтай → ажил нэмэх эсвэл сургах")
header(wsD, r2 + 1, 1, ["#", "ID", "Нэр", "Харьцаа (өмнөх)", "Харьцаа (сонгосон)", "Нэмэх мин/7х",
                        "Санал", "", "Шалтгаан", "Арга хэмжээ", "Хариуцагч"], 48)
for k in range(1, NL + 1):
    r = r2 + 1 + k
    put(wsD, "A%d" % r, k, fmt="0", align=CENTER)
    m = "MATCH(%d,$O$%d:$O$%d,0)" % (k, HD0, HD1)
    put(wsD, "B%d" % r, '=IFERROR(INDEX($A$%d:$A$%d,%s),"")' % (HD0, HD1, m), F_BOLD)
    put(wsD, "C%d" % r, '=IFERROR(INDEX($B$%d:$B$%d,%s),"")' % (HD0, HD1, m))
    put(wsD, "D%d" % r, '=IFERROR(INDEX($E$%d:$E$%d,%s),"")' % (HD0, HD1, m), fmt=NUM2)
    put(wsD, "E%d" % r, '=IFERROR(INDEX($D$%d:$D$%d,%s),"")' % (HD0, HD1, m), fmt=NUM2, fill=FILL_B)
    put(wsD, "F%d" % r, '=IFERROR(INDEX($K$%d:$K$%d,%s),"")' % (HD0, HD1, m), F_BOLD, NUM0)
    put(wsD, "G%d" % r, '=IF(B%d="","","Хэт ачаалалтай хүний ажлыг хүлээн авах; ур чадварын цоорхойгоор сургах")' % r, align=WRAP)
    inp(wsD, "I%d" % r, "Ур чадварын дутагдал (шинэ төгсөгч)" if k == 1 else None)
    inp(wsD, "J%d" % r, "E05-аас өвчтөн хүлээн авах; C04 инсулины протоколын сургалт" if k == 1 else None, align=WRAP)
    inp(wsD, "K%d" % r, "Ахлах сувилагч" if k == 1 else None)
causes = '"Ур чадварын дутагдал,Ажил хуримтлуулах,Зайлсхийх,Хуваарилалтын алдаа,Өвчин / чөлөө,Үүргийн хуваарилалт,Бусад"'
dv_list(wsD, "I7:I%d" % (6 + NL), causes)
dv_list(wsD, "I%d:I%d" % (r2 + 2, r2 + 1 + NL), causes)
put(wsD, "A%d" % (r2 + NL + 3), "Тоо:", F_BOLD, border=False)
put(wsD, "B%d" % (r2 + NL + 3), '="Хэт ачаалал "&SUM($H$%d:$H$%d)&" хүн · дутуу "&SUM($I$%d:$I$%d)&" хүн"' % (HD0, HD1, HD0, HD1), border=False)
widths(wsD, {"A": 5, "B": 8, "C": 15, "D": 10, "E": 10, "F": 11, "G": 30, "H": 12, "I": 24, "J": 42, "K": 16,
             "L": 11, "M": 14, "N": 7, "O": 7})
wsD.freeze_panes = "A5"

# ======================================================================
# 13. Хураангуй
# ======================================================================
wsH = wb.create_sheet("Хураангуй")
put(wsH, "A1", "Ачааллын тэнцвэрийн самбар — хураангуй", F_TITLE, border=False)
put(wsH, "A2", '=P_Unit&" · сонгосон 7 хоног: "&P_Week&" · эхлэх огноо "&TEXT(P_Start+7*(P_Week-1),"yyyy-mm-dd")', F_NOTE, border=False)
note(wsH, "A3", "Багийн түвшний нэгтгэл (хувь хүний нэргүй). 1-р 7 хоног = суурь (ажил цөөн хүнд төвлөрсөн); 2–4 = дүрмээр хуваарилсан. Бүх босго САНАЛ.")
header(wsH, 5, 1, ["Үзүүлэлт", "1-р 7 хоног (суурь)", "Сонгосон 7 хоног", "Өөрчлөлт", "Зорилт (санал)", "Төлөв"], 36)
KS = [
    ("Gini (ачааллын харьцаа)", "H", NUM3, '="<"&TEXT(P_GiniG,"0.00")', "{c}<P_GiniG", "{c}>P_GiniR"),
    ("Хувилбарын коэффициент (CV)", "I", NUM3, '="<"&TEXT(P_CVG,"0.00")', "{c}<P_CVG", "{c}>P_CVR"),
    ("Max ÷ дундаж", "J", NUM2, '="<"&TEXT(P_MMG,"0.00")', "{c}<P_MMG", "{c}>P_MMR"),
    ("Топ-√N хүний эзлэх хувь", "L", PCT, '=""', None, None),
    ("Price индекс", "M", NUM2, '="≤"&TEXT(P_PriceG,"0.00")', "{c}<=P_PriceG", "{c}>P_PriceR"),
    ("Илүү цаг нийт (ц)", "N", NUM1, '=""', None, None),
    ("Илүү цаг: топ-10%-ийн хувь", "O", PCT, '="≤"&TEXT(P_OTG,"0%")', "{c}<=P_OTG", "{c}>P_OTR"),
    ("Тогтмол топ (хүн)", "P", NUM0, '="0"', "{c}=0", "{c}>=P_PersistR"),
    ("Хэт ачаалал >1.15 (хүн)", "Q", NUM0, '="0"', "{c}=0", "{c}>=2"),
    ("Дутуу ачаалал <0.70 (хүн)", "R", NUM0, '="0"', "{c}=0", "{c}>=2"),
    ("Таагүй ээлж: max |зөрүү| (нэгж)", "S", NUM1, '="≤"&P_SDG', "{c}<=P_SDG", "{c}>P_SDR"),
    ("Нэгжийн ашиглалт (ачаалал ÷ чадавх)", "F", PCT, '="85–100%"', None, None),
]
for k, (lab, kc, fmt, tgt, g, rd_) in enumerate(KS):
    r = 6 + k
    put(wsH, "A%d" % r, lab, F_BOLD)
    put(wsH, "B%d" % r, "='Тэнцвэр_KPI'!%s%d" % (kc, K0), F_LINK, fmt, align=CENTER)
    put(wsH, "C%d" % r, "=INDEX('Тэнцвэр_KPI'!%s%d:%s%d,P_Week)" % (kc, K0, kc, K1), Font(name=FONT, size=10, bold=True, color="008000"), fmt, align=CENTER)
    put(wsH, "D%d" % r, "=C%d-B%d" % (r, r), fmt='+0.000;-0.000;0' if fmt in (NUM3,) else ('+0.0%;-0.0%;0.0%' if fmt == PCT else '+0.00;-0.00;0'), align=CENTER)
    put(wsH, "E%d" % r, tgt, align=CENTER)
    if g:
        put(wsH, "F%d" % r, '=IF(%s,"Улаан",IF(%s,"Ногоон","Шар"))' % (rd_.format(c="C%d" % r), g.format(c="C%d" % r)), F_BOLD, align=CENTER)
    else:
        put(wsH, "F%d" % r, "-", align=CENTER)
rk1 = 6 + len(KS)
put(wsH, "A%d" % rk1, "Bus factor-ийн цоорхой (ажил)", F_BOLD)
put(wsH, "C%d" % rk1, "=K_BusGaps", Font(name=FONT, size=10, bold=True, color="008000"), NUM0, align=CENTER)
put(wsH, "E%d" % rk1, '="0"', align=CENTER)
put(wsH, "F%d" % rk1, '=IF(C%d=0,"Ногоон","Шар")' % rk1, F_BOLD, align=CENTER)
put(wsH, "A%d" % (rk1 + 1), "RACI алдаа (процесс)", F_BOLD)
put(wsH, "C%d" % (rk1 + 1), "=K_RaciErr", Font(name=FONT, size=10, bold=True, color="008000"), NUM0, align=CENTER)
put(wsH, "E%d" % (rk1 + 1), '="0"', align=CENTER)
put(wsH, "F%d" % (rk1 + 1), '=IF(C%d=0,"Ногоон","Улаан")' % (rk1 + 1), F_BOLD, align=CENTER)
put(wsH, "A%d" % (rk1 + 2), "Ерөнхий төлөв (сонгосон 7 хоног)", F_BOLD)
put(wsH, "C%d" % (rk1 + 2), "=INDEX('Тэнцвэр_KPI'!T%d:T%d,P_Week)" % (K0, K1), F_BOLD, align=CENTER)
put(wsH, "B%d" % (rk1 + 2), "='Тэнцвэр_KPI'!T%d" % K0, F_LINK, align=CENTER)
stc = "B6:C%d" % (rk1 + 2)
frng = "F6:F%d" % (rk1 + 2)
for rng_, f_ in ((frng, "F6"), ("B%d:C%d" % (rk1 + 2, rk1 + 2), "B%d" % (rk1 + 2))):
    wsH.conditional_formatting.add(rng_, FormulaRule(formula=['%s="Улаан"' % f_], fill=FILL_R))
    wsH.conditional_formatting.add(rng_, FormulaRule(formula=['%s="Шар"' % f_], fill=FILL_Y))
    wsH.conditional_formatting.add(rng_, FormulaRule(formula=['%s="Ногоон"' % f_], fill=FILL_G))
widths(wsH, {"A": 36, "B": 14, "C": 14, "D": 11, "E": 12, "F": 10, "G": 3, "H": 9, "I": 11, "J": 12, "K": 11, "L": 12})

# Чиг хандлага
tr0 = 4
put(wsH, "H%d" % tr0, "Чиг хандлага (7 хоногоор)", F_SEC, border=False)
header(wsH, tr0 + 1, 8, ["7 хоног", "Gini", "Price индекс", "CV", "Max ÷ дундаж"], 30)
for w in range(1, WEEKS + 1):
    r = tr0 + 1 + w
    kr = K0 + w - 1
    put(wsH, "H%d" % r, "%d-р 7х" % w, align=CENTER)
    put(wsH, "I%d" % r, "='Тэнцвэр_KPI'!H%d" % kr, F_LINK, NUM3)
    put(wsH, "J%d" % r, "='Тэнцвэр_KPI'!M%d" % kr, F_LINK, NUM2)
    put(wsH, "K%d" % r, "='Тэнцвэр_KPI'!I%d" % kr, F_LINK, NUM3)
    put(wsH, "L%d" % r, "='Тэнцвэр_KPI'!J%d" % kr, F_LINK, NUM2)
trl = tr0 + 1 + WEEKS
ch = LineChart()
ch.title = "Gini ба Price индекс — 7 хоногоор"
ch.y_axis.title = "Утга"
ch.x_axis.title = "7 хоног"
ch.height, ch.width = 7.5, 15
data = Reference(wsH, min_col=9, max_col=10, min_row=tr0 + 1, max_row=trl)
ch.add_data(data, titles_from_data=True)
ch.set_categories(Reference(wsH, min_col=8, min_row=tr0 + 2, max_row=trl))
ch.roundedCorners = False
ch.legend.position = "b"
ch.legend.overlay = False
ch.title.overlay = False
ch.x_axis.title.overlay = False
ch.y_axis.title.overlay = False
ch.x_axis.delete = False
ch.y_axis.delete = False
ch.y_axis.scaling.min = 0
ch.y_axis.majorGridlines = None
for s in ch.series:
    s.smooth = False
    s.marker.symbol = "circle"
ch.series[0].graphicalProperties.line.solidFill = "1F3864"
ch.series[1].graphicalProperties.line.solidFill = "C55A11"
wsH.add_chart(ch, "H11")

# Лоренцын муруй
lz0 = rk1 + 5
section(wsH, "A%d" % lz0, "Лоренцын муруй — ачааллын харьцаа (өсөх дарааллаар хуримтлуулсан)")
header(wsH, lz0 + 1, 1, ["k", "Ажилтны хуримтлагдсан хувь", "Тэгш хуваарилалт", "1-р 7 хоног (суурь)", "Сонгосон 7 хоног"], 36)
w1r = "'Ачаалал'!%s" % LRNG(WCOL[1]["ratio"])
swr = "'Ачаалал'!%s" % LRNG(HELP["sel_ratio"])
for k in range(0, NS + 1):
    r = lz0 + 2 + k
    put(wsH, "A%d" % r, k, fmt="0", align=CENTER)
    put(wsH, "B%d" % r, "=A%d/%d" % (r, NS), fmt=PCT, align=CENTER)
    put(wsH, "C%d" % r, "=B%d" % r, fmt=PCT, align=CENTER)
    if k == 0:
        put(wsH, "D%d" % r, 0, fmt=PCT, align=CENTER)
        put(wsH, "E%d" % r, 0, fmt=PCT, align=CENTER)
    else:
        put(wsH, "D%d" % r, "=D%d+SMALL(%s,A%d)/SUM(%s)" % (r - 1, w1r, r, w1r), F_LINK, PCT, align=CENTER)
        put(wsH, "E%d" % r, "=E%d+SMALL(%s,A%d)/SUM(%s)" % (r - 1, swr, r, swr), F_LINK, PCT, align=CENTER)
lzl = lz0 + 2 + NS
sc = ScatterChart()
sc.title = "Лоренцын муруй"
sc.style = 13
sc.x_axis.title = "Ажилтны хуримтлагдсан хувь (бага ачаалалтайгаас)"
sc.y_axis.title = "Ачааллын хуримтлагдсан хувь"
sc.height, sc.width = 9, 15
xref = Reference(wsH, min_col=2, min_row=lz0 + 2, max_row=lzl)
for colk, color in ((3, "A6A6A6"), (4, "C00000"), (5, "1F3864")):
    yref = Reference(wsH, min_col=colk, min_row=lz0 + 1, max_row=lzl)
    s = Series(yref, xref, title_from_data=True)
    s.marker.symbol = "none"
    s.smooth = False
    s.graphicalProperties.line.solidFill = color
    s.graphicalProperties.line.width = 22000 if colk != 3 else 12000
    if colk == 3:
        s.graphicalProperties.line.dashStyle = "dash"
    sc.series.append(s)
sc.x_axis.scaling.min, sc.x_axis.scaling.max = 0, 1
sc.y_axis.scaling.min, sc.y_axis.scaling.max = 0, 1
sc.x_axis.number_format = "0%"
sc.y_axis.number_format = "0%"
sc.x_axis.majorGridlines = None
sc.roundedCorners = False
sc.legend.position = "b"
sc.legend.overlay = False
sc.title.overlay = False
sc.x_axis.title.overlay = False
sc.y_axis.title.overlay = False
sc.x_axis.delete = False
sc.y_axis.delete = False
wsH.add_chart(sc, "H%d" % (lz0 + 5))
wsH.freeze_panes = "A5"

# ======================================================================
# Заавар (сүүлд бөглөнө)
# ======================================================================
widths(ws0, {"A": 4, "B": 30, "C": 100})
put(ws0, "A1", "Ачааллын тэнцвэрийн самбар — заавар", F_TITLE, border=False)
note(ws0, "A2", "Эмнэлгийн нэг тасгийн ажил, хариуцлагыг ажилтны чадавхтай харьцуулан жигд хуваарилж байгаа эсэхийг долоо хоног бүр хянах хэрэгсэл. Бүх босго, стандарт минут, коэффициент САНАЛ; жишээ өгөгдөл зохиомол.")
lines = [
    ("Зорилго", "Ижил гарц биш — ЧАДАВХТАЙ ХАРЬЦУУЛСАН ЖИГД АЧААЛАЛ ба ТОДОРХОЙ ХАМТЫН ХАРИУЦЛАГА. Price-ийн «√N хүн ажлын талыг хийнэ» гэдэг нь хууль биш (Nicholls 1988; Glänzel & Schubert 1985 албан ёсны шалгалтаар батлагдаагүй, эмнэлэгт шалгагдаагүй); энд зөвхөн төвлөрлийн тодорхойлох индекс болгон ашиглана."),
    ("Өнгө", "Цэнхэр бичиг + шар дэвсгэр = оруулах нүд · Хар = томьёо · Ногоон бичиг = өөр хуудаснаас холбоос · Тод шар = гол сонголт (P_Week) · Саарал = туслах тооцоо."),
    ("1. Параметр", "Стандарт цаг, бүртгэгдэхгүй цагийн хувь, харьцааны бүс (0.85–1.10), босго (1.15 / 0.70), KPI-ийн ногоон/улаан босго, таагүй ээлжийн жин, bus factor. P_Week-ээр шинжлэх 7 хоногийг сонгоно."),
    ("2. Ажлын_каталог", "Ажлын төрөл бүрийн стандарт минут (WISN-ийн үйл ажиллагааны стандарт, сувилахуйн хүндийн оноо, RVU-тэй төстэй жин). «Үл харагдах» ажил (дадлага удирдах, хороо, сургалт, баримтжуулалт, хуваарь зохицуулах) заавал орно."),
    ("3. Ажилтан", "ID, нэр, албан тушаал, бүлэг, FTE, ур чадварын коэффициент (шинэ төгсөгч / резидент 0.8), бусад хасалт (ц/7х), ээлжийн сан. Чадавхыг автоматаар тооцно."),
    ("4. Ажлын_бүртгэл", "Нэг нэгдсэн бүртгэл: HIS-ийн экспорт (хэвтэлт, үзлэг, ажилбар, эм) + эмнэлзүйн бус ажлын гарын бүртгэл + цагийн бүртгэл (шөнө, амралтын өдөр, баяр, илүү цаг). Мөр бүр: 7 хоног, ID, код, тоо."),
    ("5. Ачаалал", "Ажилтан × 7 хоног: ачаалал (мин), чадавх, харьцаа, төлөв, топ-10% тэмдэг, тогтмол топ. Нууц: зөвхөн тухайн хүн ба шууд удирдлага."),
    ("6. Тэнцвэр_KPI", "Нэгж × 7 хоног: Gini (SUMPRODUCT дундаж үнэмлэхүй зөрүү), CV, max ÷ дундаж, Price индекс, илүү цагийн төвлөрөл, тогтмол топ, таагүй ээлжийн зөрүү, RAG төлөв."),
    ("7. Ур_чадвар", "Ур чадварын матриц (0–3). Чухал ажил бүрт ≥3 чадварлаг хүн (bus factor). Дутуу бол сургалтын төлөвлөгөө."),
    ("8. RACI", "Процесс бүрт яг нэг A — автомат шалгалт. Доор нь huddle, аудит, хороог ээлжлэх (round-robin) хуваарь."),
    ("9. Шударга_хуваарь", "Шөнө, амралтын өдөр, баярын ээлжийг FTE-д тохируулсан шударга хувьтай харьцуулж, хуримтлагдсан үлдэгдлийг дараагийн үе рүү шилжүүлнэ. Дараагийн ээлжийг хамгийн сөрөг үлдэгдэлтэй хүнд."),
    ("10. Дахин_хуваарилах", "Харьцаа >1.15 дараалсан 2 долоо хоног → шилжүүлэх минут + санал болгох хүлээн авагч; <0.70 → ажил нэмэх / сургах. Шалтгааныг тэмдэглэнэ; анхдагчаар шийтгэлгүй."),
    ("11. Хураангуй", "Суурь (1-р 7 хоног) ба сонгосон 7 хоногийн KPI, Gini ба Price индексийн чиг хандлага, Лоренцын муруй. Багийн huddle-д үзүүлнэ."),
    ("Долоо хоног бүр", "(1) HIS экспорт ба гарын бүртгэлийг Ажлын_бүртгэл-д нэмэх → (2) P_Week-ийг шинэчлэх → (3) Хураангуй ба Тэнцвэр_KPI-г huddle-д хэлэлцэх → (4) Дахин_хуваарилах жагсаалтын шалтгаан, арга хэмжээг бөглөх → (5) Шударга_хуваарийн саналаар дараагийн таагүй ээлжийг хуваарилах."),
    ("Өргөтгөх", "Шинэ ажилтан: Ажилтан, Ачаалал, Ур_чадвар, Шударга_хуваарь хуудсанд мөрийг хүснэгтийн ДОТОР оруулна (сүүлийн мөрийн дараа биш). 5-аас олон 7 хоног: скриптийн WEEKS утгыг өөрчилж дахин үүсгэнэ."),
    ("Эрсдэл", "Бүртгэлээр «тоглох» → 5% түүвэр шалгалт · Хяналт гэж айх → багийн түвшний өгөгдөл · Хуурамч тэгш байдал → ур чадварын коэффициент · Lean-ийн ачаалал нэмэгдэх эрсдэл → нэгжийн ашиглалтыг 100%-иас доош барих."),
    ("Эх сурвалж", "Тайлангийн «Жигд ачаалал, жигд хариуцлагын удирдлагын тогтолцоо» хэсэг: Nicholls 1988; Beck, Beatty & Sackett 2014; Cross, Rebele & Grant 2016; Babcock et al. 2017; Karau & Williams 1993; Mayo ED RPA (Traub et al.); RSNA 2021 радиологийн автомат хуваарилалт; WHO WISN 2023."),
]
for k, (a, b) in enumerate(lines):
    r = 4 + k
    put(ws0, "B%d" % r, a, F_BOLD, align=WRAP)
    put(ws0, "C%d" % r, b, align=WRAP)
    ws0.row_dimensions[r].height = 30 if len(b) < 160 else 44
leg = 4 + len(lines) + 1
section(ws0, "B%d" % leg, "Өнгөний тайлбар")
put(ws0, "B%d" % (leg + 1), "Оруулах нүд", F_IN, fill=FILL_IN)
put(ws0, "B%d" % (leg + 2), "Гол сонголт", F_IN, fill=FILL_KEY)
put(ws0, "B%d" % (leg + 3), "Тооцоолсон гаралт", fill=FILL_OUT)
put(ws0, "B%d" % (leg + 4), "Өөр хуудасны холбоос", F_LINK)
put(ws0, "B%d" % (leg + 5), "Туслах тооцоо", fill=FILL_HELP)

ORDER = ["Заавар", "Параметр", "Ажлын_каталог", "Ажилтан", "Ажлын_бүртгэл", "Ачаалал", "Тэнцвэр_KPI",
         "Ур_чадвар", "RACI", "Шударга_хуваарь", "Дахин_хуваарилах", "Хураангуй"]
wb._sheets = [wb[n] for n in ORDER]
wb.active = 0
wb.save(OUT)
print("saved", OUT, "register rows", len(REG))
