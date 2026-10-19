"""Genera DOCX y PDF equivalentes desde perfiles.json.

Dependencias: python-docx y reportlab.
Ejecutar: python generar.py
"""
from pathlib import Path
import json
from html import escape

from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, HRFlowable

ROOT = Path(__file__).resolve().parent.parent
PROFILES = json.loads((ROOT / 'fuentes/perfiles.json').read_text())
NAME = 'WILHELM ANTONIO REYES ROMERO'
CONTACT = 'Managua, Nicaragua · +505 5854 8759 · wilhelmreyes0303@gmail.com'
LINKS = [
    ('wilhelmportfolio.vercel.app', 'https://wilhelmportfolio.vercel.app/'),
    ('github.com/WilhelmPro007', 'https://github.com/WilhelmPro007'),
    ('LinkedIn', 'https://www.linkedin.com/in/wilhelm-antonio-reyes-romero-b28993149/'),
]
EDUCATION = [
    ('Universidad Nacional de Ingeniería — UNI–RUPAP', '2017–Actualidad', 'Ingeniería de Sistemas · En curso'),
    ('Colegio Privado Azul de Nicaragua', '2016', 'Bachillerato'),
]
LANGUAGES = 'Español: nativo · Inglés: intermedio–avanzado.'
FONT = 'Liberation Serif'
FONT_PATH = Path('/usr/share/fonts/liberation')
for suffix, filename in [('Regular', 'Regular'), ('Bold', 'Bold'), ('Italic', 'Italic'), ('BoldItalic', 'BoldItalic')]:
    pdfmetrics.registerFont(TTFont('CV' + suffix, str(FONT_PATH / f'LiberationSerif-{filename}.ttf')))
pdfmetrics.registerFontFamily('CVRegular', normal='CVRegular', bold='CVBold', italic='CVItalic', boldItalic='CVBoldItalic')

STYLES = {
    'name': ParagraphStyle('Name', fontName='CVBold', fontSize=16, leading=19, alignment=1, spaceAfter=3),
    'title': ParagraphStyle('Title', fontName='CVBold', fontSize=11, leading=13, alignment=1, spaceAfter=3),
    'contact': ParagraphStyle('Contact', fontName='CVRegular', fontSize=9.5, leading=11.5, alignment=1, spaceAfter=2),
    'heading': ParagraphStyle('Heading', fontName='CVBold', fontSize=10.5, leading=12.5, spaceBefore=8, spaceAfter=4),
    'body': ParagraphStyle('Body', fontName='CVRegular', fontSize=10.5, leading=12.5, spaceAfter=2),
    'role': ParagraphStyle('Role', fontName='CVItalic', fontSize=10.5, leading=12.5, spaceAfter=2),
    'bullet': ParagraphStyle('Bullet', fontName='CVRegular', fontSize=10.5, leading=12.5, leftIndent=10, firstLineIndent=-7, spaceAfter=1.5),
}


def pdf_para(text, kind='body'):
    return Paragraph(text, STYLES[kind])


def dated_pdf(label, date):
    # A paragraph with a right-aligned tab equivalent, without a content table.
    class DatedLine(Paragraph):
        def draw(self):
            super().draw()
            if date:
                self.canv.setFont('CVRegular', 10.5)
                self.canv.drawRightString(self.width, 2, date)
    p = DatedLine('<b>' + escape(label) + '</b>', STYLES['body'])
    # Validate that the left and right texts have room before rendering.
    available = A4[0] - 2 * 45.3543
    assert pdfmetrics.stringWidth(label, 'CVBold', 10.5) + pdfmetrics.stringWidth(date, 'CVRegular', 10.5) + 14 < available, label
    return p


def write_pdf(profile):
    path = ROOT / f'CV_Wilhelm_Reyes_{profile["id"]}.pdf'
    story = [pdf_para(NAME, 'name'), pdf_para(escape(profile['title']), 'title'), pdf_para(CONTACT, 'contact')]
    story.append(pdf_para(' · '.join(f'<link href="{escape(url)}" color="black">{escape(label)}</link>' for label, url in LINKS), 'contact'))
    story.extend([Spacer(1, 4), HRFlowable(width='100%', thickness=0.6, color='black')])
    story.extend([pdf_para('PERFIL PROFESIONAL', 'heading'), pdf_para(escape(profile['summary']))])
    story.append(pdf_para('COMPETENCIAS', 'heading'))
    for label, content in profile['skills']:
        story.append(pdf_para(f'<b>{escape(label)}:</b> {escape(content)}'))
    for section in profile['sections']:
        for idx, entry in enumerate(section['entries']):
            block = []
            if idx == 0:
                block.append(pdf_para(section['heading'], 'heading'))
            else:
                block.append(Spacer(1, 4))
            block.extend([dated_pdf(entry['org'], entry['date']), pdf_para(escape(entry['role']), 'role')])
            block.extend(pdf_para('• ' + escape(b), 'bullet') for b in entry['bullets'])
            story.append(KeepTogether(block))
    education = [pdf_para('FORMACIÓN ACADÉMICA', 'heading')]
    for org, date, degree in EDUCATION:
        education.extend([dated_pdf(org, date), pdf_para(escape(degree))])
    story.append(KeepTogether(education))
    story.append(KeepTogether([pdf_para('IDIOMAS Y ACTIVIDADES', 'heading'), pdf_para(LANGUAGES), pdf_para(escape(profile['extra']))]))
    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=45.3543, rightMargin=45.3543,
                            topMargin=36, bottomMargin=36, title=f'{NAME} — {profile["title"]}', author='Wilhelm Antonio Reyes Romero')
    doc.build(story)


def hyperlink(paragraph, label, url):
    link = OxmlElement('w:hyperlink')
    link.set(qn('r:id'), paragraph.part.relate_to(url, RT.HYPERLINK, is_external=True))
    run = OxmlElement('w:r')
    props = OxmlElement('w:rPr')
    color = OxmlElement('w:color'); color.set(qn('w:val'), '000000'); props.append(color)
    size = OxmlElement('w:sz'); size.set(qn('w:val'), '19'); props.append(size)
    run.append(props)
    text = OxmlElement('w:t'); text.text = label; run.append(text)
    link.append(run); paragraph._p.append(link)


def paragraph(doc, text='', bold=False, italic=False, size=10.5, after=2, before=0, keep=False):
    p = doc.add_paragraph()
    fmt = p.paragraph_format
    fmt.line_spacing = Pt(12.5)
    fmt.space_before = Pt(before)
    fmt.space_after = Pt(after)
    fmt.keep_with_next = keep
    fmt.keep_together = True
    r = p.add_run(text); r.bold = bold; r.italic = italic; r.font.size = Pt(size)
    return p


def heading(doc, text):
    paragraph(doc, text, bold=True, before=8, after=4, keep=True)


def dated_docx(doc, label, date):
    p = paragraph(doc, label, bold=True, keep=True)
    p.paragraph_format.tab_stops.add_tab_stop(Cm(17.8), WD_TAB_ALIGNMENT.RIGHT)
    r = p.add_run('\t' + date); r.bold = False


def write_docx(profile):
    doc = Document()
    sec = doc.sections[0]
    sec.page_width = Cm(21); sec.page_height = Cm(29.7)
    sec.top_margin = Pt(36); sec.bottom_margin = Pt(36)
    sec.left_margin = Cm(1.6); sec.right_margin = Cm(1.6)
    style = doc.styles['Normal']
    style.font.name = FONT; style.font.size = Pt(10.5); style.font.color.rgb = RGBColor(0, 0, 0)
    style.paragraph_format.line_spacing = Pt(12.5)
    style.paragraph_format.space_after = Pt(2)
    for text, size, bold in [(NAME, 16, True), (profile['title'], 11, True), (CONTACT, 9.5, False)]:
        p = paragraph(doc, text, size=size, bold=bold, after=3, keep=True)
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.line_spacing = Pt(19 if size == 16 else 13 if size == 11 else 11.5)
    p = paragraph(doc, after=5, keep=True)
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for idx, (label, url) in enumerate(LINKS):
        if idx:
            p.add_run(' · ').font.size = Pt(9.5)
        hyperlink(p, label, url)
    borders = OxmlElement('w:pBdr'); border = OxmlElement('w:bottom')
    for key, value in [('val','single'), ('sz','5'), ('space','5'), ('color','000000')]:
        border.set(qn('w:' + key), value)
    borders.append(border); p._p.get_or_add_pPr().append(borders)
    heading(doc, 'PERFIL PROFESIONAL'); paragraph(doc, profile['summary'])
    heading(doc, 'COMPETENCIAS')
    for label, content in profile['skills']:
        p = paragraph(doc)
        p.add_run(label + ': ').bold = True; p.add_run(content)
    for section in profile['sections']:
        heading(doc, section['heading'])
        for idx, entry in enumerate(section['entries']):
            dated_docx(doc, entry['org'], entry['date'])
            if idx:
                doc.paragraphs[-1].paragraph_format.space_before = Pt(4)
            paragraph(doc, entry['role'], italic=True, keep=True)
            for bidx, bullet in enumerate(entry['bullets']):
                p = paragraph(doc, '• ' + bullet, after=1.5, keep=bidx < len(entry['bullets']) - 1)
                p.paragraph_format.left_indent = Pt(10)
                p.paragraph_format.first_line_indent = Pt(-7)
    heading(doc, 'FORMACIÓN ACADÉMICA')
    for org, date, degree in EDUCATION:
        dated_docx(doc, org, date); paragraph(doc, degree)
    heading(doc, 'IDIOMAS Y ACTIVIDADES')
    paragraph(doc, LANGUAGES); paragraph(doc, profile['extra'])
    doc.core_properties.title = f'{NAME} — {profile["title"]}'
    doc.core_properties.author = 'Wilhelm Antonio Reyes Romero'
    doc.core_properties.subject = 'CV profesional adaptado al puesto; formato inspirado en Harvard MCS'
    output = ROOT / 'editables'
    output.mkdir(exist_ok=True)
    doc.save(output / f'CV_Wilhelm_Reyes_{profile["id"]}.docx')


if __name__ == '__main__':
    for profile in PROFILES:
        write_docx(profile)
        write_pdf(profile)
        print(profile['id'])
