"""Valida contenido, estructura DOCX y PDF de una página. Requiere Poppler."""
from pathlib import Path
from html import unescape
import json
import re
import subprocess
import zipfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
PROFILES = json.loads((ROOT / 'fuentes/perfiles.json').read_text())
NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}


def normalize(text):
    return re.sub(r'\s+', '', text)


report = ['VALIDACIÓN DE CV — 18 de octubre de 2026', '']
for profile in PROFILES:
    stem = 'CV_Wilhelm_Reyes_' + profile['id']
    pdf = ROOT / (stem + '.pdf')
    word = ROOT / 'editables' / (stem + '.docx')
    info = subprocess.check_output(['pdfinfo', str(pdf)], text=True)
    assert re.search(r'Pages:\s+1\b', info), stem + ': paginación inesperada'
    assert '595.276 x 841.89' in info, stem + ': tamaño inesperado'
    pdf_text = subprocess.check_output(['pdftotext', '-layout', str(pdf), '-'], text=True)
    with zipfile.ZipFile(word) as archive:
        assert archive.testzip() is None
        for name in archive.namelist():
            if name.endswith(('.xml', '.rels')):
                ET.fromstring(archive.read(name))
        root = ET.fromstring(archive.read('word/document.xml'))
        docx_text = ''.join(n.text or '' for n in root.findall('.//w:t', NS))
        assert not root.findall('.//w:tbl', NS), 'El documento debe tener una sola columna sin tablas'
        assert len(root.findall('.//w:hyperlink', NS)) == 3
        assert root.find('.//w:cols', NS).get('{'+NS['w']+'}num', '1') == '1'
    expected = [profile['title'], profile['summary'], profile['extra']]
    expected.extend(label + ': ' + text for label, text in profile['skills'])
    for section in profile['sections']:
        expected.append(section['heading'])
        for entry in section['entries']:
            expected.extend([entry['org'], entry['date'], entry['role'], *entry['bullets']])
    expected.extend(['WILHELM ANTONIO REYES ROMERO', 'wilhelmreyes0303@gmail.com', '+505 5854 8759',
                     'Ingeniería de Sistemas · En curso', 'Español: nativo · Inglés: intermedio–avanzado.'])
    for content in expected:
        assert normalize(content) in normalize(pdf_text), (stem, 'PDF', content)
        assert normalize(content) in normalize(docx_text), (stem, 'DOCX', content)
    for bad in ['Diseñé', 'Construí', 'Implementé', 'Integré', 'Gestioné']:
        assert bad not in pdf_text, (stem, 'Primera persona')
    # Detectar palabras fuera del área imprimible y enlaces preservados.
    bbox = subprocess.check_output(['pdftotext', '-bbox', str(pdf), '-'], text=True)
    bounds = [(float(x0), float(y0), float(x1), float(y1)) for x0, y0, x1, y1 in
              re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)"', bbox)]
    assert bounds and all(x0 >= 30 and y0 >= 25 and x1 <= 565 and y1 <= 810 for x0,y0,x1,y1 in bounds)
    assert pdf.read_bytes().count(b'/Subtype /Link') == 3
    report.append(f'{profile["id"]}: PDF A4, 1 página; texto completo; DOCX válido; 3 enlaces por formato; sin desbordes.')

report.extend(['', 'Ocho PDF y ocho DOCX verificados.',
               'La paginación de los PDF está comprobada. Los DOCX se validaron estructuralmente y por contenido.',
               'No se realizó conversión ni renderizado de Word con Microsoft Word o LibreOffice.',
               'Revisión visual adicional: composición de las ocho páginas PDF.'])
(ROOT / 'VALIDACION.txt').write_text('\n'.join(report) + '\n')
print('\n'.join(report))
