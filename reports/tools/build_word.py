#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Нэгдсэн судалгааны тайланг Markdown хэсгүүдээс Word (.docx) болгон угсарна.

Ажиллуулах:
    python3 build_word.py [--out PATH] [--formulas auto|omml|code] [--no-pages]

Алхмууд:
  1. Эх Markdown файлуудаас "## " гарчгаар хэсгүүдийг тогтсон дарааллаар таслан авч нэгтгэнэ.
     ```latex блокуудыг $$...$$ (Word-ийн жинхэнэ тэгшитгэл) болгоно; pandoc хөрвүүлж
     чадахгүй томьёо бол сүүдэртэй monospace блок хэвээр үлдэнэ.
  2. pandoc-оор (өөрчилсөн reference.docx-тэй) docx болгоно (## -> Heading 1 гэх мэт).
  3. XML-ийг Python-оор засна: хүснэгт (хүрээ, толгой мөр, 9pt, баганын өргөн, толгой мөрийг
     давтах), гарчиг (TOC талбар + кэшлэсэн мөрүүд), A4/2 см захын зай, хуудасны дугаар,
     settings.xml-д updateFields, 12+ баганатай хүснэгтийг хэвтээ хуудсанд байрлуулна.
  4. LibreOffice байвал PDF болгон хөрвүүлж, гарчиг бүрийн хуудасны дугаарыг олж TOC-ийн
     кэшэд бичнэ (Word нээхэд талбарыг дахин шинэчилнэ).

"Сарын цалингийн систем.md" одоогоор байхгүй бол алгасаад анхааруулга хэвлэнэ; файл
нэмэгдсэний дараа скриптийг дахин ажиллуулахад л хангалттай.
"""
import argparse
import copy
import os
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile

from lxml import etree

HERE = os.path.dirname(os.path.abspath(__file__))
REPORTS = os.path.dirname(HERE)
MAIN = os.path.join(REPORTS, "Эмнэлгийн мэргэжлийн KPI судалгаа.md")
SUPP = os.path.join(REPORTS, "Эмнэлгийн мэргэжлийн KPI нэмэлт хэсэг.md")
DEFAULT_OUT = os.path.join(REPORTS, "Эмнэлгийн KPI, цалин ба цагийн системийн нэгдсэн тайлан.docx")
SOFFICE_PY_DIR = os.environ.get(
    "SOFFICE_PY_DIR",
    "/root/.claude/skills/synced/ab296eb7-4126-42fd-a9e3-7bd118c94276_9010b1d1-626f-4525-abf4-44a57e07fcd0/docx/scripts",
)

# (төрөл, файл, гарчиг) — "section" бол "## гарчиг" хэсгийг, "file" бол бүх файлыг авна.
SECTIONS = [
    ("section", MAIN, "Хураангуй"),
    ("section", MAIN, "Арга зүй ба олон улсын хүрээ"),
    ("section", MAIN, "Эмч нар"),
    ("section", MAIN, "Сувилагч, эх баригч, асрагч"),
    ("section", MAIN, "Эмнэлзүйн туслах мэргэжлүүд"),
    ("section", MAIN, "Удирдлага ба үйлчилгээний алба"),
    ("section", MAIN, "Захиргааны оффисын ажилтнууд"),
    ("section", MAIN, "Солонгос ба хөгжингүй орнуудын туршлага"),
    ("section", SUPP, "Хятад ба Европын бусад орнуудын туршлага"),
    ("section", SUPP, "Цалингийн үнэлгээ ба тооцооллын систем"),
    ("file", os.path.join(REPORTS, "Туркийн загварын аргачлал.md"), None),
    ("file", os.path.join(REPORTS, "parts", "Шударга үнэлгээний систем.md"), None),
    ("file", os.path.join(REPORTS, "Цалин ба цагийн систем.md"), None),
    ("optional_file", os.path.join(REPORTS, "Сарын цалингийн систем.md"), None),
    ("file", os.path.join(REPORTS, "parts", "Жигд ачааллын удирдлагын тогтолцоо.md"), None),
    ("section", MAIN, "Монголын нөхцөл"),
    ("section", MAIN, "Хэрэгжүүлэх зөвлөмж"),
    ("section", MAIN, "Эх сурвалж"),
]

TITLE = "Эмнэлгийн мэргэжил тус бүрийн KPI, цалин ба цагийн системийн нэгдсэн судалгааны тайлан"
SUBTITLE = "Олон агентын судалгааны нэгдсэн тайлан"
DATE = "2026 оны 12-р сар"
TOC_TITLE = "Гарчиг"
NOTE_MD = (
    "**Анхааруулга.** Энэ тайланд дурдсан бүх санал (коэффициент, жин, босго, тааз, "
    "тооцооллын загвар, зорилтот түвшин) нь судалгааны санал бөгөөд Монгол Улсын хууль, "
    "журам, албан ёсны шийдвэр биш. \"батлагдаагүй\" гэж тэмдэглэсэн, эсвэл хайлтын үр дүнгийн "
    "хэсэгчилсэн ишлэл (search excerpt)-д тулгуурласан мэдээллийг хэрэглэхээс өмнө анхдагч "
    "эх сурвалжаас нь заавал шалгаж баталгаажуулна уу."
)

# ---------------------------------------------------------------- хуудасны тохиргоо
PAGE_W, PAGE_H = 11906, 16838          # A4, twips
MARGIN = 1134                          # 2 см
TEXT_W = PAGE_W - 2 * MARGIN           # 9638
TEXT_W_LAND = PAGE_H - 2 * MARGIN      # 14570
WIDE_TABLE_COLS = 12                   # үүнээс олон баганатай хүснэгт хэвтээ хуудсанд
FONT = "Arial"
MONO = "Courier New"

W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
R_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
M_NS = "http://schemas.openxmlformats.org/officeDocument/2006/math"
NSMAP = {"w": W_NS, "r": R_NS, "m": M_NS}


def w(tag):
    return "{%s}%s" % (W_NS, tag)


def log(msg):
    print(msg, file=sys.stderr)


# ================================================================ 1. Markdown угсрах
FENCE_RE = re.compile(r"^\s*```")


def read_lines(path):
    with open(path, encoding="utf-8") as f:
        return f.read().replace("\r\n", "\n").split("\n")


def extract_section(path, heading):
    lines = read_lines(path)
    in_fence, start = False, None
    for i, line in enumerate(lines):
        if FENCE_RE.match(line):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if line.startswith("## "):
            if start is not None:
                return lines[start:i]
            if line[3:].strip() == heading:
                start = i
    if start is None:
        raise SystemExit("АЛДАА: '%s' файлд '## %s' гарчиг олдсонгүй" % (path, heading))
    return lines[start:]


def strip_level1(lines):
    out, in_fence = [], False
    for line in lines:
        if FENCE_RE.match(line):
            in_fence = not in_fence
        elif not in_fence and re.match(r"^#\s", line):
            continue          # тусдаа хэсгүүдийн илүүдэл "# " гарчиг
        out.append(line)
    return out


CODE_SPAN_RE = re.compile(r"(`+)(.+?)\1")


def escape_dollars(line):
    """Текстэн дэх $ тэмдгийг pandoc-ийн inline math гэж уншихаас сэргийлнэ (S$100 гэх мэт)."""
    out, pos = [], 0
    for m in CODE_SPAN_RE.finditer(line):
        out.append(re.sub(r"(?<!\\)\$", r"\\$", line[pos:m.start()]))
        out.append(m.group(0))
        pos = m.end()
    out.append(re.sub(r"(?<!\\)\$", r"\\$", line[pos:]))
    return "".join(out)


def split_top_level(tex, sep_re):
    """Хаалт, \\begin..\\end, \\left..\\right-ийн гүн 0 байх үеийн тусгаарлагчаар хуваана."""
    parts, depth, last, i = [], 0, 0, 0
    tok = re.compile(r"\\begin\{[^}]*\}|\\end\{[^}]*\}|\\left\b|\\right\b|\\[{}]|[{}]|" + sep_re)
    for m in tok.finditer(tex):
        t = m.group(0)
        if t.startswith("\\begin") or t == "{" or t == "\\left":
            depth += 1
        elif t.startswith("\\end") or t == "}" or t == "\\right":
            depth -= 1
        elif t in ("\\{", "\\}"):
            pass
        elif depth == 0:
            parts.append(tex[last:m.start()])
            last = m.end()
    parts.append(tex[last:])
    return parts


def latex_pieces(body):
    """Нэг ```latex блокийг бие даасан тэгшитгэлүүдэд хуваана (\\\\ мөр ба \\qquad дагуу)."""
    pieces = []
    for block in split_top_level(body, r"\\\\"):
        for p in split_top_level(block, r"\\qquad\b"):
            p = re.sub(r"[\s,;]+$", "", p.strip())
            p = re.sub(r"^[\s,;]+", "", p)
            if p:
                pieces.append(p)
    return pieces


_math_cache = {}


def pandoc_math_ok(tex, tmpdir):
    if tex in _math_cache:
        return _math_cache[tex]
    src = os.path.join(tmpdir, "mathtest.md")
    with open(src, "w", encoding="utf-8") as f:
        f.write("$$\n%s\n$$\n" % tex)
    r = subprocess.run(["pandoc", src, "-f", "markdown", "-o", os.path.join(tmpdir, "mathtest.docx")],
                       capture_output=True, text=True)
    ok = r.returncode == 0 and "Could not convert TeX math" not in r.stderr
    _math_cache[tex] = ok
    return ok


def transform(lines, formulas, tmpdir, stats):
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        m = re.match(r"^\s*```\s*([A-Za-z]*)", line)
        if m:
            lang = m.group(1).lower()
            j = i + 1
            while j < len(lines) and not FENCE_RE.match(lines[j]):
                j += 1
            body = lines[i + 1:j]
            i = j + 1
            if lang in ("latex", "tex", "math"):
                tex = "\n".join(body)
                pieces = latex_pieces(tex)
                use_omml = formulas != "code" and all(pandoc_math_ok(p, tmpdir) for p in pieces)
                if formulas == "omml" and not use_omml:
                    log("АНХААР: pandoc хөрвүүлж чадаагүй томьёо -> monospace: %s" % tex[:80])
                if use_omml:
                    stats["omml_blocks"] += 1
                    stats["omml_eqs"] += len(pieces)
                    for p in pieces:
                        out += ["", "$$", p, "$$", ""]
                else:
                    stats["code_blocks"] += 1
                    out += ["", "```"] + body + ["```", ""]
            else:
                out += ["```"] + body + ["```"]
            continue
        out.append(escape_dollars(line))
        i += 1
    return out


def assemble(formulas, tmpdir):
    stats = {"omml_blocks": 0, "omml_eqs": 0, "code_blocks": 0}
    md, included, missing = [], [], []
    md += ['::: {custom-style="Title Note"}', NOTE_MD, ":::", ""]
    for kind, path, heading in SECTIONS:
        if kind == "section":
            lines = extract_section(path, heading)
            label = "%s :: ## %s" % (os.path.basename(path), heading)
        else:
            if not os.path.exists(path):
                if kind == "optional_file":
                    log("АНХААРУУЛГА: '%s' файл одоогоор алга — алгаслаа. Файл нэмэгдсэний дараа "
                        "скриптийг дахин ажиллуулна уу." % path)
                    missing.append(os.path.basename(path))
                    continue
                raise SystemExit("АЛДАА: файл олдсонгүй: %s" % path)
            lines = read_lines(path)
            label = os.path.basename(path)
        lines = strip_level1(lines)
        h1 = [l[3:].strip() for l in lines if l.startswith("## ")]
        included.append((label, h1))
        md += transform(lines, formulas, tmpdir, stats) + ["", ""]
    return "\n".join(md) + "\n", included, missing, stats


# ================================================================ 2. reference.docx
def P(xml):
    return etree.fromstring('<root xmlns:w="%s">%s</root>' % (W_NS, xml))[0]


def rfonts(name):
    return '<w:rFonts w:ascii="{0}" w:hAnsi="{0}" w:eastAsia="{0}" w:cs="{0}"/>'.format(name)


STYLE_DEFS = {
    "Normal": ('paragraph', 'Normal', None,
               '<w:spacing w:after="120" w:line="264" w:lineRule="auto"/>',
               rfonts(FONT) + '<w:sz w:val="22"/><w:szCs w:val="22"/>'),
    "BodyText": ('paragraph', 'Body Text', 'Normal', '<w:spacing w:before="60" w:after="120"/>', ''),
    "FirstParagraph": ('paragraph', 'First Paragraph', 'BodyText', '', ''),
    "Compact": ('paragraph', 'Compact', 'BodyText', '<w:spacing w:before="20" w:after="40"/>', ''),
    "Title": ('paragraph', 'Title', 'Normal',
              '<w:spacing w:before="2800" w:after="360" w:line="276" w:lineRule="auto"/><w:jc w:val="center"/>',
              rfonts(FONT) + '<w:b/><w:bCs/><w:color w:val="1F3864"/><w:sz w:val="48"/><w:szCs w:val="48"/>'),
    "Subtitle": ('paragraph', 'Subtitle', 'Title', '<w:spacing w:before="240" w:after="240"/><w:jc w:val="center"/>',
                 '<w:b w:val="0"/><w:bCs w:val="0"/><w:color w:val="2E5597"/><w:sz w:val="30"/><w:szCs w:val="30"/>'),
    "Date": ('paragraph', 'Date', 'Normal', '<w:spacing w:before="480" w:after="1200"/><w:jc w:val="center"/>',
             '<w:color w:val="404040"/><w:sz w:val="26"/><w:szCs w:val="26"/>'),
    "TitleNote": ('paragraph', 'Title Note', 'Normal',
                  '<w:pBdr><w:top w:val="single" w:sz="4" w:space="6" w:color="A6A6A6"/>'
                  '<w:left w:val="single" w:sz="4" w:space="6" w:color="A6A6A6"/>'
                  '<w:bottom w:val="single" w:sz="4" w:space="6" w:color="A6A6A6"/>'
                  '<w:right w:val="single" w:sz="4" w:space="6" w:color="A6A6A6"/></w:pBdr>'
                  '<w:shd w:val="clear" w:color="auto" w:fill="F2F2F2"/>'
                  '<w:spacing w:before="240" w:after="120"/><w:ind w:left="567" w:right="567"/><w:jc w:val="both"/>',
                  '<w:sz w:val="20"/><w:szCs w:val="20"/>'),
    "Heading1": ('paragraph', 'heading 1', 'Normal',
                 '<w:keepNext/><w:keepLines/><w:pageBreakBefore/><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="1F3864"/></w:pBdr>'
                 '<w:spacing w:before="0" w:after="240"/><w:outlineLvl w:val="0"/>',
                 rfonts(FONT) + '<w:b/><w:bCs/><w:color w:val="1F3864"/><w:sz w:val="32"/><w:szCs w:val="32"/>'),
    "Heading2": ('paragraph', 'heading 2', 'Normal',
                 '<w:keepNext/><w:keepLines/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="1"/>',
                 rfonts(FONT) + '<w:b/><w:bCs/><w:color w:val="2E5597"/><w:sz w:val="26"/><w:szCs w:val="26"/>'),
    "Heading3": ('paragraph', 'heading 3', 'Normal',
                 '<w:keepNext/><w:keepLines/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="2"/>',
                 rfonts(FONT) + '<w:b/><w:bCs/><w:color w:val="2E5597"/><w:sz w:val="23"/><w:szCs w:val="23"/>'),
    "Heading4": ('paragraph', 'heading 4', 'Normal',
                 '<w:keepNext/><w:keepLines/><w:spacing w:before="200" w:after="60"/><w:outlineLvl w:val="3"/>',
                 rfonts(FONT) + '<w:b/><w:bCs/><w:i/><w:color w:val="404040"/><w:sz w:val="22"/><w:szCs w:val="22"/>'),
    "BlockText": ('paragraph', 'Block Text', 'BodyText',
                  '<w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="8EAADB"/></w:pBdr>'
                  '<w:shd w:val="clear" w:color="auto" w:fill="F2F6FC"/><w:spacing w:before="120" w:after="120"/>'
                  '<w:ind w:left="284" w:right="284"/>', '<w:sz w:val="21"/><w:szCs w:val="21"/>'),
    "SourceCode": ('paragraph', 'Source Code', 'Normal',
                   '<w:pBdr><w:top w:val="single" w:sz="4" w:space="4" w:color="BFBFBF"/>'
                   '<w:left w:val="single" w:sz="4" w:space="4" w:color="BFBFBF"/>'
                   '<w:bottom w:val="single" w:sz="4" w:space="4" w:color="BFBFBF"/>'
                   '<w:right w:val="single" w:sz="4" w:space="4" w:color="BFBFBF"/></w:pBdr>'
                   '<w:shd w:val="clear" w:color="auto" w:fill="F2F2F2"/>'
                   '<w:wordWrap w:val="1"/><w:spacing w:before="120" w:after="120" w:line="240" w:lineRule="auto"/>',
                   rfonts(MONO) + '<w:sz w:val="18"/><w:szCs w:val="18"/>'),
    "TOCHeading": ('paragraph', 'TOC Heading', 'Normal',
                   '<w:keepNext/><w:spacing w:before="0" w:after="240"/>',
                   rfonts(FONT) + '<w:b/><w:bCs/><w:color w:val="1F3864"/><w:sz w:val="32"/><w:szCs w:val="32"/>'),
    "TOC1": ('paragraph', 'toc 1', 'Normal',
             '<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="%d"/></w:tabs><w:spacing w:before="100" w:after="20"/>' % TEXT_W,
             '<w:b/><w:bCs/><w:sz w:val="21"/><w:szCs w:val="21"/>'),
    "TOC2": ('paragraph', 'toc 2', 'Normal',
             '<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="%d"/></w:tabs><w:spacing w:before="0" w:after="10"/><w:ind w:left="284"/>' % TEXT_W,
             '<w:sz w:val="19"/><w:szCs w:val="19"/>'),
    "Footer": ('paragraph', 'footer', 'Normal', '<w:spacing w:after="0"/><w:jc w:val="center"/>',
               '<w:color w:val="595959"/><w:sz w:val="18"/><w:szCs w:val="18"/>'),
    "VerbatimChar": ('character', 'Verbatim Char', None, None,
                     rfonts(MONO) + '<w:sz w:val="20"/><w:szCs w:val="20"/>'),
    "Hyperlink": ('character', 'Hyperlink', None, None, '<w:color w:val="0563C1"/><w:u w:val="single"/>'),
}


def build_reference(path):
    subprocess.run(["pandoc", "-o", path, "--print-default-data-file", "reference.docx"], check=True)
    with zipfile.ZipFile(path) as z:
        parts = {n: z.read(n) for n in z.namelist()}
    root = etree.fromstring(parts["word/styles.xml"])
    # Үндсэн фонт ба хэл
    rpr = root.find("w:docDefaults/w:rPrDefault/w:rPr", NSMAP)
    for child in list(rpr):
        rpr.remove(child)
    for xml in (rfonts(FONT), '<w:sz w:val="22"/>', '<w:szCs w:val="22"/>',
                '<w:lang w:val="mn-MN" w:eastAsia="en-US" w:bidi="ar-SA"/>'):
        rpr.append(P(xml))
    for el in root.iter():               # анхдагч загварын илүүдэл тэмдэгт ('>') цэвэрлэнэ
        if el.tail and el.tail.strip():
            el.tail = None
    by_id = {s.get(w("styleId")): s for s in root.findall("w:style", NSMAP)}
    for sid, (stype, name, based, ppr, rpr_xml) in STYLE_DEFS.items():
        old = by_id.get(sid)
        xml = ['<w:style xmlns:w="%s" w:type="%s" w:styleId="%s"%s>' % (
            W_NS, stype, sid, ' w:default="1"' if sid == "Normal" else (' w:customStyle="1"' if sid in ("TitleNote", "FirstParagraph", "Compact", "SourceCode", "VerbatimChar") else ""))]
        xml.append('<w:name w:val="%s"/>' % name)
        if based:
            xml.append('<w:basedOn w:val="%s"/>' % based)
        if sid.startswith("Heading") or sid in ("Title", "Subtitle", "Date", "TitleNote"):
            xml.append('<w:next w:val="BodyText"/>')
        if sid.startswith("TOC") and sid != "TOCHeading":
            xml.append('<w:uiPriority w:val="39"/><w:unhideWhenUsed/>')
        xml.append('<w:qFormat/>')
        if ppr is not None:
            xml.append('<w:pPr>%s</w:pPr>' % ppr)
        xml.append('<w:rPr>%s</w:rPr>' % rpr_xml)
        xml.append('</w:style>')
        new = etree.fromstring("".join(xml))
        if old is not None:
            old.addprevious(new)
            root.remove(old)
        else:
            root.append(new)
    parts["word/styles.xml"] = etree.tostring(root, xml_declaration=True, encoding="UTF-8", standalone=True)
    write_zip(path, parts)


def write_zip(path, parts):
    order = ["[Content_Types].xml"] + [n for n in parts if n != "[Content_Types].xml"]
    tmp = path + ".tmp"
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as z:
        for n in order:
            if n.endswith("/"):
                continue        # ZIP-ийн хавтасны бичлэг оруулахгүй
            z.writestr(n, parts[n])
    os.replace(tmp, path)


# ================================================================ 3. XML засвар
PPR_ORDER = ["pStyle", "keepNext", "keepLines", "pageBreakBefore", "framePr", "widowControl", "numPr",
             "suppressLineNumbers", "pBdr", "shd", "tabs", "suppressAutoHyphens", "kinsoku", "wordWrap",
             "overflowPunct", "topLinePunct", "autoSpaceDE", "autoSpaceDN", "bidi", "adjustRightInd",
             "snapToGrid", "spacing", "ind", "contextualSpacing", "mirrorIndents", "suppressOverlap", "jc",
             "textDirection", "textAlignment", "textboxTightWrap", "outlineLvl", "divId", "cnfStyle", "rPr",
             "sectPr", "pPrChange"]
RPR_ORDER = ["rStyle", "rFonts", "b", "bCs", "i", "iCs", "caps", "smallCaps", "strike", "dstrike", "outline",
             "shadow", "emboss", "imprint", "noProof", "snapToGrid", "vanish", "webHidden", "color", "spacing",
             "w", "kern", "position", "sz", "szCs", "highlight", "u", "effect", "bdr", "shd", "fitText",
             "vertAlign", "rtl", "cs", "em", "lang", "eastAsianLayout", "specVanish", "oMath"]


def set_child(parent, tag, order, attrs=None):
    """parent дотор w:tag элементийг схемийн дарааллаар үүсгэж/шинэчилнэ."""
    el = parent.find(w(tag))
    if el is None:
        el = etree.Element(w(tag))
        idx = order.index(tag)
        pos = len(parent)
        for i, ch in enumerate(parent):
            name = etree.QName(ch).localname
            if name in order and order.index(name) > idx:
                pos = i
                break
        parent.insert(pos, el)
    for k, v in (attrs or {}).items():
        el.set(w(k), v)
    return el


def get_pr(el, tag):
    pr = el.find(w(tag))
    if pr is None:
        pr = etree.Element(w(tag))
        el.insert(0, pr)
    return pr


def text_of(el):
    return "".join(t.text or "" for t in el.iter(w("t")))


def wlen(s):
    """Тэмдэгтийн өргөний ойролцоо жин: том үсэг өргөн, цэг таслал нарийн."""
    n = 0.0
    for ch in s:
        if ch.isupper():
            n += 1.3
        elif ch in ".,:;!|'()[]-/ il":
            n += 0.6
        else:
            n += 1.0
    return n


def measure_cols(rows, ncols):
    mins, maxs = [1] * ncols, [1] * ncols
    for ri, tr in enumerate(rows):
        bold = 1.2 if ri == 0 else 1.0       # толгой мөр тод тул өргөн
        for ci, tc in enumerate(tr.findall(w("tc"))[:ncols]):
            for p in tc.findall(w("p")):
                txt = text_of(p)
                words = re.findall(r"[^\s\-/]+[\-/]?", txt)   # Word зураас, ташуу зураасны дараа тасалдаг
                lw = max((wlen(x) for x in words), default=1)
                mins[ci] = max(mins[ci], min(lw * bold, 22))
                maxs[ci] = max(maxs[ci], min(wlen(txt) * bold, 600))
    return mins, maxs


def column_widths(mins, maxs, avail, char_w, pad):
    mn = [m * char_w + pad for m in mins]
    mx = [max(a, b * char_w + pad) for a, b in zip(mn, maxs)]
    if sum(mx) <= avail:
        extra = avail - sum(mx)
        tot = sum(mx)
        ws = [x + extra * x / tot for x in mx]
    elif sum(mn) >= avail:
        ws = [x * avail / sum(mn) for x in mn]
    else:
        # Хөтчийн автомат хүснэгтийн арга: min дээр (max-min)-тэй пропорциональ нэмнэ
        room = avail - sum(mn)
        span = [b - a for a, b in zip(mn, mx)]
        ws = [a + room * s / sum(span) for a, s in zip(mn, span)]
    ws = [int(x) for x in ws]
    ws[-1] += avail - sum(ws)
    return ws


def table_font(ncols):
    if ncols <= 6:
        return 18          # 9 pt
    if ncols <= 9:
        return 16          # 8 pt
    return 14              # 7 pt


BORDER = '<w:{0} w:val="single" w:sz="4" w:space="0" w:color="A6A6A6"/>'


def fix_table(tbl, avail):
    grid = tbl.find(w("tblGrid"))
    rows = tbl.findall(w("tr"))
    ncols = max(len(grid.findall(w("gridCol"))), max(len(r.findall(w("tc"))) for r in rows))
    sz = table_font(ncols)
    mar = 85 if ncols <= 6 else 57
    char_w = sz * 6.0          # ~0.6 em Arial/Cyrillic (тоо, том үсэг), twips
    widths = column_widths(*measure_cols(rows, ncols), avail=avail, char_w=char_w, pad=2 * mar + 30)

    old = tbl.find(w("tblPr"))
    style = old.find(w("tblStyle")) if old is not None else None
    tblpr = etree.Element(w("tblPr"))
    if style is not None:
        tblpr.append(copy.deepcopy(style))
    tblpr.append(P('<w:tblW w:w="5000" w:type="pct"/>'))
    borders = "".join(BORDER.format(s) for s in ("top", "left", "bottom", "right", "insideH", "insideV"))
    tblpr.append(P('<w:tblBorders>%s</w:tblBorders>' % borders))
    tblpr.append(P('<w:tblLayout w:type="autofit"/>'))
    tblpr.append(P('<w:tblCellMar><w:top w:w="28" w:type="dxa"/><w:left w:w="%d" w:type="dxa"/>'
                   '<w:bottom w:w="28" w:type="dxa"/><w:right w:w="%d" w:type="dxa"/></w:tblCellMar>' % (mar, mar)))
    tblpr.append(P('<w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" '
                   'w:noHBand="0" w:noVBand="1"/>'))
    if old is not None:
        old.addprevious(tblpr)
        tbl.remove(old)
    else:
        tbl.insert(0, tblpr)

    for g in list(grid):
        grid.remove(g)
    for wd in widths:
        grid.append(P('<w:gridCol w:w="%d"/>' % wd))

    for ri, tr in enumerate(rows):
        header = ri == 0
        trpr = tr.find(w("trPr"))
        if trpr is not None:
            tr.remove(trpr)
        if header:
            tr.insert(0, P('<w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>'))
        for ci, tc in enumerate(tr.findall(w("tc"))):
            tcpr = tc.find(w("tcPr"))
            if tcpr is not None:
                tc.remove(tcpr)
            xml = '<w:tcPr><w:tcW w:w="%d" w:type="dxa"/>' % widths[min(ci, len(widths) - 1)]
            if header:
                xml += '<w:shd w:val="clear" w:color="auto" w:fill="DCE6F2"/><w:vAlign w:val="center"/>'
            xml += '</w:tcPr>'
            tc.insert(0, P(xml))
            for p in tc.findall(w("p")):
                ppr = get_pr(p, "pPr")
                set_child(ppr, "spacing", PPR_ORDER, {"before": "0", "after": "0", "line": "240", "lineRule": "auto"})
                prpr = set_child(ppr, "rPr", PPR_ORDER)
                set_child(prpr, "sz", RPR_ORDER, {"val": str(sz)})
                set_child(prpr, "szCs", RPR_ORDER, {"val": str(sz)})
                for r in p.iter(w("r")):
                    rpr = r.find(w("rPr"))
                    if rpr is None:
                        rpr = etree.Element(w("rPr"))
                        r.insert(0, rpr)
                    if header:
                        set_child(rpr, "b", RPR_ORDER)
                        set_child(rpr, "bCs", RPR_ORDER)
                    set_child(rpr, "sz", RPR_ORDER, {"val": str(sz)})
                    set_child(rpr, "szCs", RPR_ORDER, {"val": str(sz)})
    return ncols


def sect_pr(landscape=False, title_pg=False):
    if landscape:
        pg = '<w:pgSz w:w="%d" w:h="%d" w:orient="landscape"/>' % (PAGE_H, PAGE_W)
    else:
        pg = '<w:pgSz w:w="%d" w:h="%d"/>' % (PAGE_W, PAGE_H)
    return P('<w:sectPr xmlns:r="%s"><w:footerReference w:type="default" r:id="rIdFtr1"/>%s'
             '<w:pgMar w:top="%d" w:right="%d" w:bottom="%d" w:left="%d" w:header="567" w:footer="567" w:gutter="0"/>'
             '<w:cols w:space="708"/>%s</w:sectPr>'
             % (R_NS, pg, MARGIN, MARGIN, MARGIN, MARGIN, '<w:titlePg/>' if title_pg else ''))


def para_with_sect(sp):
    p = etree.Element(w("p"))
    ppr = etree.SubElement(p, w("pPr"))
    ppr.append(P('<w:spacing w:before="0" w:after="0"/>'))
    rpr = etree.SubElement(ppr, w("rPr"))
    rpr.append(P('<w:sz w:val="2"/>'))
    ppr.append(sp)
    return p


FOOTER_XML = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    '<w:ftr xmlns:w="%s" xmlns:r="%s"><w:p><w:pPr><w:pStyle w:val="Footer"/><w:jc w:val="center"/></w:pPr>'
    '<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>'
    '<w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r>'
    '<w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>' % (W_NS, R_NS))


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def build_toc(entries, pages):
    """entries: [(level, text, bookmark)], pages: {bookmark: page} эсвэл None."""
    xml = ['<w:sdt xmlns:w="%s"><w:sdtPr><w:docPartObj><w:docPartGallery w:val="Table of Contents"/>'
           '<w:docPartUnique/></w:docPartObj></w:sdtPr><w:sdtContent>' % W_NS]
    xml.append('<w:p><w:pPr><w:pStyle w:val="TOCHeading"/></w:pPr><w:r><w:t>%s</w:t></w:r></w:p>' % esc(TOC_TITLE))
    field_begin = ('<w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r>'
                   '<w:r><w:instrText xml:space="preserve"> TOC \\o "1-2" \\h \\z \\u </w:instrText></w:r>'
                   '<w:r><w:fldChar w:fldCharType="separate"/></w:r>')
    for i, (lvl, text, bm) in enumerate(entries):
        pg = str(pages.get(bm, "")) if pages else "000"
        x = '<w:p><w:pPr><w:pStyle w:val="TOC%d"/></w:pPr>' % lvl
        if i == 0:
            x += field_begin
        x += ('<w:hyperlink w:anchor="%s" w:history="1"><w:r><w:t xml:space="preserve">%s</w:t></w:r>'
              '<w:r><w:tab/></w:r><w:r><w:t>%s</w:t></w:r></w:hyperlink>' % (bm, esc(text), pg))
        if i == len(entries) - 1:
            x += '<w:r><w:fldChar w:fldCharType="end"/></w:r>'
        x += '</w:p>'
        xml.append(x)
    xml.append('</w:sdtContent></w:sdt>')
    return etree.fromstring("".join(xml))


def postprocess(raw_docx, out_docx, pages=None):
    with zipfile.ZipFile(raw_docx) as z:
        parts = {n: z.read(n) for n in z.namelist() if not n.endswith("/")}
    doc = etree.fromstring(parts["word/document.xml"])
    body = doc.find(w("body"))

    # pandoc-ийн хэсгийн bookmark-уудыг устгаж, гарчиг бүрт _Toc bookmark тавина
    for b in list(body.iter(w("bookmarkStart"))) + list(body.iter(w("bookmarkEnd"))):
        b.getparent().remove(b)
    entries, bid, first_h1 = [], 9000, None
    for p in body.iter(w("p")):
        st = p.find("w:pPr/w:pStyle", NSMAP)
        if st is None or st.get(w("val")) not in ("Heading1", "Heading2"):
            continue
        lvl = 1 if st.get(w("val")) == "Heading1" else 2
        if lvl == 1 and first_h1 is None:
            first_h1 = p
        bid += 1
        name = "_Toc%06d" % (bid - 9000)
        ppr = p.find(w("pPr"))
        ppr.addnext(P('<w:bookmarkStart w:id="%d" w:name="%s"/>' % (bid, name)))
        p.append(P('<w:bookmarkEnd w:id="%d"/>' % bid))
        entries.append((lvl, re.sub(r"\s+", " ", text_of(p)).strip(), name))

    # Гарчиг (TOC): гарчгийн хуудасны дараа шинэ хуудсанд
    if first_h1 is not None:
        toc = build_toc(entries, pages)
        first_h1.addprevious(toc)
        # Нүүр хуудсыг тусдаа хэсэг болгоно (дараагийн хуудаснаас гарчиг эхэлнэ, нүүрэнд дугааргүй)
        cover_last = toc.getprevious()
        if cover_last is not None and cover_last.tag == w("p"):
            set_child(get_pr(cover_last, "pPr"), "sectPr", PPR_ORDER)
            cover_last.find(w("pPr")).replace(cover_last.find("w:pPr/w:sectPr", NSMAP), sect_pr(title_pg=True))
        else:
            toc.addprevious(para_with_sect(sect_pr(title_pg=True)))

    # Хүснэгтүүд
    wide = []
    for tbl in list(body.iter(w("tbl"))):
        ncols = len(tbl.find(w("tblGrid")).findall(w("gridCol")))
        landscape = ncols >= WIDE_TABLE_COLS and tbl.getparent() is body
        fix_table(tbl, TEXT_W_LAND if landscape else TEXT_W)
        if landscape:
            wide.append(tbl)

    # Хэт өргөн хүснэгтүүдийг хэвтээ хэсэгт (өмнөх богино тайлбар мөртэй нь)
    for tbl in wide:
        start = tbl
        prev = tbl.getprevious()
        if prev is not None and prev.tag == w("p") and len(text_of(prev)) < 250:
            st = prev.find("w:pPr/w:pStyle", NSMAP)
            if st is None or not st.get(w("val")).startswith("Heading"):
                start = prev
        start.addprevious(para_with_sect(sect_pr(landscape=False)))
        tbl.addnext(para_with_sect(sect_pr(landscape=True)))

    # Баримтын төгсгөлийн sectPr (босоо A4), эхний хэсэгт titlePg (нүүр хуудсанд дугааргүй)
    last = body.find(w("sectPr"))
    if last is not None:
        body.remove(last)
    body.append(sect_pr(landscape=False))
    first_sp = next(body.iter(w("sectPr")))
    if first_sp.find(w("titlePg")) is None:
        first_sp.append(P('<w:titlePg/>'))

    # pPr-ийн хүүхдүүдийг схемийн дарааллаар (pandoc numPr-ийг pStyle-ийн өмнө бичдэг)
    rank = {n: i for i, n in enumerate(PPR_ORDER)}
    for ppr in body.iter(w("pPr")):
        kids = list(ppr)
        srt = sorted(kids, key=lambda c: rank.get(etree.QName(c).localname, len(rank)))
        if srt != kids:
            for c in kids:
                ppr.remove(c)
            for c in srt:
                ppr.append(c)

    parts["word/document.xml"] = etree.tostring(doc, xml_declaration=True, encoding="UTF-8", standalone=True)

    # Хөл хэсэг (хуудасны дугаар)
    parts["word/footer1.xml"] = FOOTER_XML.encode("utf-8")
    rels = parts["word/_rels/document.xml.rels"].decode("utf-8")
    if "footer1.xml" not in rels:
        rels = rels.replace("</Relationships>",
                            '<Relationship Id="rIdFtr1" Type="http://schemas.openxmlformats.org/officeDocument/2006/'
                            'relationships/footer" Target="footer1.xml"/></Relationships>')
    parts["word/_rels/document.xml.rels"] = rels.encode("utf-8")
    ct = parts["[Content_Types].xml"].decode("utf-8")
    if "/word/footer1.xml" not in ct:
        ct = ct.replace("</Types>", '<Override PartName="/word/footer1.xml" ContentType="application/'
                        'vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>')
    parts["[Content_Types].xml"] = ct.encode("utf-8")

    # settings.xml: Word нээхэд талбаруудыг (TOC) шинэчилнэ
    st = etree.fromstring(parts["word/settings.xml"])
    if st.find(w("updateFields")) is None:
        uf = P('<w:updateFields w:val="true"/>')
        after = ["hdrShapeDefaults", "footnotePr", "endnotePr", "compat", "docVars", "rsids", "mathPr",
                 "attachedSchema", "themeFontLang", "clrSchemeMapping", "doNotIncludeSubdocsInStats",
                 "doNotAutoCompressPictures", "forceUpgrade", "captions", "readModeInkLockDown", "smartTagType",
                 "schemaLibrary", "shapeDefaults", "doNotEmbedSmartTags", "decimalSymbol", "listSeparator"]
        for ch in st:
            if etree.QName(ch).localname in after:
                ch.addprevious(uf)
                break
        else:
            st.append(uf)
    parts["word/settings.xml"] = etree.tostring(st, xml_declaration=True, encoding="UTF-8", standalone=True)

    write_zip(out_docx, parts)
    return entries


# ================================================================ 4. PDF-ээр хуудасны дугаар олох
def to_pdf(docx, outdir):
    os.makedirs(outdir, exist_ok=True)
    args = ["--headless", "--convert-to", "pdf", "--outdir", outdir, docx]
    try:
        sys.path.insert(0, SOFFICE_PY_DIR)
        from office.soffice import run_soffice   # noqa: E402
        r = run_soffice(args, capture_output=True, text=True, timeout=900)
    except ImportError:
        if not shutil.which("soffice"):
            return None
        prof = tempfile.mkdtemp(prefix="lo_profile_")
        r = subprocess.run(["soffice", "-env:UserInstallation=file://" + prof] + args,
                           capture_output=True, text=True, timeout=900)
    pdf = os.path.join(outdir, os.path.splitext(os.path.basename(docx))[0] + ".pdf")
    if not os.path.exists(pdf):
        log("АНХААР: PDF хөрвүүлэлт амжилтгүй: %s" % (r.stderr or r.stdout)[-500:])
        return None
    return pdf


def norm(s):
    return re.sub(r"\s+", " ", s).strip()


def find_pages(pdf, entries, toc_last=None):
    """Гарчиг бүрийн хуудсыг олно. toc_last (0-ээс эхэлсэн, TOC-ийн сүүлийн хуудас) өгөөгүй бол
    "000" орлуулгатай TOC-оос тодорхойлно (эхний дамжлагад)."""
    txt = subprocess.run(["pdftotext", pdf, "-"], capture_output=True, text=True, check=True).stdout
    raw_pages = txt.split("\f")
    pages = [norm(p) for p in raw_pages]
    if toc_last is None:
        toc_last = 0
        for i, p in enumerate(raw_pages[:40]):
            if re.search(r"(?m)(?<![\d,.])000\s*$", p):
                toc_last = i
    found, cur = {}, toc_last + 1
    for lvl, text, bm in entries:
        key = norm(text)
        for j in range(cur, len(pages)):
            if (pages[j].startswith(key) if lvl == 1 else key in pages[j]):   # H1 үргэлж шинэ хуудасны эхэнд
                found[bm] = j + 1
                cur = j
                break
        else:
            log("АНХААР: PDF-ээс гарчиг олдсонгүй: %s" % text)
    return found, len(pages) - (1 if pages and not pages[-1] else 0), toc_last


# ================================================================ main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--formulas", choices=["auto", "omml", "code"], default="auto",
                    help="auto/omml: pandoc-ийн Word тэгшитгэл (хөрвөхгүй бол monospace); code: бүгд monospace")
    ap.add_argument("--no-pages", action="store_true", help="LibreOffice-оор TOC-ийн хуудасны дугаар бөглөхгүй")
    ap.add_argument("--keep-md", help="Нэгтгэсэн Markdown-ыг энэ замд хадгална (шалгахад)")
    args = ap.parse_args()

    tmp = tempfile.mkdtemp(prefix="build_word_")
    try:
        md, included, missing, stats = assemble(args.formulas, tmp)
        md_path = os.path.join(tmp, "combined.md")
        with open(md_path, "w", encoding="utf-8") as f:
            f.write(md)
        if args.keep_md:
            shutil.copy(md_path, args.keep_md)
        meta = os.path.join(tmp, "meta.yaml")
        with open(meta, "w", encoding="utf-8") as f:
            f.write('---\ntitle: "%s"\nsubtitle: "%s"\ndate: "%s"\nlang: mn-MN\n---\n' % (TITLE, SUBTITLE, DATE))
        ref = os.path.join(tmp, "reference.docx")
        build_reference(ref)
        raw = os.path.join(tmp, "raw.docx")
        r = subprocess.run(
            ["pandoc", md_path, "-f", "markdown+lists_without_preceding_blankline-subscript-superscript-yaml_metadata_block-raw_tex-raw_html",
             "-t", "docx", "--metadata-file", meta, "--reference-doc", ref,
             "--shift-heading-level-by=-1", "--no-highlight", "-o", raw],
            capture_output=True, text=True)
        if r.returncode != 0:
            raise SystemExit("pandoc алдаа: " + r.stderr)
        for line in r.stderr.splitlines():
            log("pandoc: " + line)

        entries = postprocess(raw, args.out)
        npages = None
        if not args.no_pages:
            pages, toc_last = None, None
            for attempt in range(3):
                pdf = to_pdf(args.out, os.path.join(tmp, "pdf%d" % attempt))
                if pdf is None:
                    log("АНХААР: LibreOffice олдсонгүй/амжилтгүй — TOC-ийн дугаарыг Word нээхэд шинэчилнэ.")
                    break
                new_pages, npages, toc_last = find_pages(pdf, entries, toc_last)
                if new_pages == pages:
                    break
                pages = new_pages
                postprocess(raw, args.out, pages)

        print("Гаралт: %s" % args.out)
        if npages:
            print("Хуудас (LibreOffice-оор): %d" % npages)
        print("Орсон хэсгүүд:")
        for label, h1 in included:
            print("  - %s  ->  %s" % (label, "; ".join(h1)))
        for mname in missing:
            print("  ! АЛГА (алгассан): %s" % mname)
        print("Томьёо: %d блок Word тэгшитгэл (%d тэгшитгэл), %d блок monospace"
              % (stats["omml_blocks"], stats["omml_eqs"], stats["code_blocks"]))
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
