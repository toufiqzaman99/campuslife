# -*- coding: utf-8 -*-
"""Translate sajid proposal_CampusEase_web.docx into an English-only task form."""
from docx import Document

SRC = 'D:/sajid/sajid proposal_CampusEase_web.docx'
FALLBACK = 'D:/sajid/sajid proposal_CampusEase_web_EN.docx'

doc = Document(SRC)

def set_text(p, text):
    if p.runs:
        p.runs[0].text = text
        for r in p.runs[1:]:
            r._element.getparent().remove(r._element)
    else:
        p.add_run(text)

# --- top header ---
for p in doc.paragraphs:
    if p.text.strip() == '台州学院毕业设计(论文)':
        set_text(p, 'TAIZHOU UNIVERSITY GRADUATION PROJECT (THESIS)')
    elif p.text.strip() == '任 务 书':
        set_text(p, 'TASK ASSIGNMENT')

t = doc.tables[0]

# --- labels & cells ---
LABELS = {
    '课题名称': 'Project Title',
    '姓  名': 'Name',
    '学  号': 'Student ID',
    '班  级': 'Class',
    '指导教师': 'Supervisor',
    'Project Schedule：': 'Project Schedule:',
    '指导教师签字:   ': "Supervisor's Signature:   ",
    '系主任签字:  ': "Dean's Signature:  ",
    '2025年 月 日': 'Date: ______ / ______ / ______',
}

def walk_paras(paras):
    for p in paras:
        key = p.text.strip()
        if key in LABELS:
            set_text(p, LABELS[key])

walk_paras(doc.paragraphs)
for tbl in doc.tables:
    for row in tbl.rows:
        seen = set()
        for cell in row.cells:
            if id(cell._tc) in seen:
                continue
            seen.add(id(cell._tc))
            walk_paras(cell.paragraphs)

# --- remove the Chinese subtitle line in the title cell ---
title_cell = t.rows[0].cells[1]
for p in list(title_cell.paragraphs):
    if p.text.strip().startswith('面向国际学生'):
        p._element.getparent().remove(p._element)

try:
    doc.save(SRC)
    print('saved:', SRC)
except PermissionError:
    doc.save(FALLBACK)
    print('LOCKED in Word - saved as:', FALLBACK)
