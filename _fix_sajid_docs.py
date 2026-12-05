# -*- coding: utf-8 -*-
"""Fix sajid proposal_CampusEase(1).docx in place (website topic) and
regenerate sajid Literature_Review_CampusEase(1).docx as the website version."""
import os
from docx import Document

# ---------------------------------------------------------------- Proposal fix
PROP_SRC = 'sajid proposal_CampusEase(1).docx'
PROP_FALLBACK = 'sajid proposal_CampusEase_web.docx'

SHORT_TITLE = ('CampusEase: Design and Development of an Intelligent Campus '
               'Service Platform for International Students.')
SHORT_TITLE_CN = '面向国际学生的智能校园服务平台的设计与开发'

doc = Document(PROP_SRC)
t = doc.tables[0]

def set_text(p, text):
    if p.runs:
        p.runs[0].text = text
        for r in p.runs[1:]:
            r._element.getparent().remove(r._element)
    else:
        p.add_run(text)

# 1) Title cell: merge the two split paragraphs into one + add Chinese line
title_cell = t.rows[0].cells[1]
paras = [p for p in title_cell.paragraphs if p.text.strip()]
# keep the first paragraph (English), drop the split second one
set_text(paras[0], SHORT_TITLE)
for p in paras[1:]:
    # remove extra paragraphs entirely (keep one empty placeholder paragraph)
    if p.text.strip():
        set_text(p, '')
# add Chinese title paragraph after the English one (copy first para style)
if len([p for p in title_cell.paragraphs if p.text.strip()]) < 2:
    from docx.oxml.ns import qn
    new_p = title_cell.add_paragraph()
    new_p.style = paras[0].style
    run = new_p.add_run(' ' + SHORT_TITLE_CN)
    if paras[0].runs:
        src_run = paras[0].runs[0]
        run.font.name = src_run.font.name
        run.font.size = src_run.font.size
        run.font.bold = src_run.font.bold
        # copy east asian font setting
        try:
            if src_run._element.rPr is not None and src_run._element.rPr.rFonts is not None:
                run._element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:eastAsia'), '宋体')
        except Exception:
            pass

# 2) Fix the accidentally-reverted line
for row in t.rows:
    for cell in row.cells:
        for p in cell.paragraphs:
            if p.text.strip() == 'Study and analyze existing healthcare application technologies, including:':
                set_text(p, 'Study and analyze existing campus service application technologies, including:')

# 3) Project Title row -> short official title
for row in t.rows:
    for cell in row.cells:
        for p in cell.paragraphs:
            if p.text.strip().startswith('CampusEase: An Intelligent Campus Service Platform Integrating'):
                set_text(p, SHORT_TITLE)

try:
    doc.save(PROP_SRC)
    print('proposal saved:', PROP_SRC)
except PermissionError:
    doc.save(PROP_FALLBACK)
    print('proposal LOCKED - saved as:', PROP_FALLBACK)

# ---------------------------------------------------------------- Lit review (website version)
LIT_SRC = 'sajid Literature_Review_CampusEase(1).docx'
LIT_FALLBACK = 'sajid Literature_Review_CampusEase_web.docx'

import io
s = io.open('_make_litreview.py', encoding='utf-8').read()

# use the user's title
old_title = ("para('Literature Review of \"CampusEase: An Intelligent Campus Service Platform Integrating '\n"
             "     'Enrollment Guidance, Campus Life Management, Event Notifications, and Academic '\n"
             "     'Information Services for International Students\"',")
new_title = ("para('Literature Review of \"Design and Development of an Intelligent Campus Service '\n"
             "     'Platform for International Students\"',")
assert old_title in s, 'title block not found'
s = s.replace(old_title, new_title)

# output to the user's file, with fallback if locked
s = s.replace("OUT = '04_Literature_Review_CampusEase.docx'",
              "OUT = '" + LIT_SRC + "'")

try:
    exec(compile(s, '_make_litreview.py', 'exec'))
    print('lit review saved:', LIT_SRC)
except PermissionError:
    s = s.replace("OUT = '" + LIT_SRC + "'", "OUT = '" + LIT_FALLBACK + "'")
    exec(compile(s, '_make_litreview.py', 'exec'))
    print('lit review LOCKED - saved as:', LIT_FALLBACK)
