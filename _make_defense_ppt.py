# -*- coding: utf-8 -*-
"""Proposal Defense PPT for CampusEase — 17 slides, cinematic academic theme."""
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn
import os

# ---------------- palette & constants ----------------
NAVY = RGBColor(0x1C, 0x2B, 0x3E)
NAVY2 = RGBColor(0x24, 0x37, 0x4F)
IVORY = RGBColor(0xF6, 0xF3, 0xEC)
PAPER = RGBColor(0xFB, 0xF9, 0xF4)
BRONZE = RGBColor(0xA9, 0x8F, 0x5F)
BRONZE_LT = RGBColor(0xE9, 0xD5, 0xAE)
BLUE = RGBColor(0x3E, 0x62, 0x78)
DARK = RGBColor(0x23, 0x2A, 0x33)
MUTED = RGBColor(0x6E, 0x76, 0x81)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
GREEN = RGBColor(0x5C, 0x7F, 0x62)

SERIF = 'Times New Roman'
SANS = 'Arial'

SW, SH = Inches(13.333), Inches(7.5)
prs = Presentation()
prs.slide_width = SW
prs.slide_height = SH
BLANK = prs.slide_layouts[6]

FIGS = 'D:/sajid/_figs'
SHOTS = 'D:/sajid/_pptshots'

def slide(bg=IVORY):
    s = prs.slides.add_slide(BLANK)
    r = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, SW, SH)
    r.fill.solid(); r.fill.fore_color.rgb = bg
    r.line.fill.background()
    r.shadow.inherit = False
    return s

def rect(s, x, y, w, h, color, line=None):
    r = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, y, w, h)
    r.fill.solid(); r.fill.fore_color.rgb = color
    if line is None:
        r.line.fill.background()
    else:
        r.line.color.rgb = line; r.line.width = Pt(0.75)
    r.shadow.inherit = False
    return r

def text(s, x, y, w, h, runs, size=18, color=DARK, bold=False, align=PP_ALIGN.LEFT,
         font=SANS, anchor=MSO_ANCHOR.TOP, line_spacing=1.15, space_after=6):
    """runs: str, or list of paragraphs; each paragraph is str or list of (text, dict)."""
    tb = s.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    if isinstance(runs, str):
        runs = [runs]
    for i, para in enumerate(runs):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        p.space_after = Pt(space_after)
        parts = para if isinstance(para, list) else [(para, {})]
        for txt, opts in parts:
            r = p.add_run(); r.text = txt
            f = r.font
            f.name = opts.get('font', font)
            f.size = Pt(opts.get('size', size))
            f.bold = opts.get('bold', bold)
            f.italic = opts.get('italic', False)
            f.color.rgb = opts.get('color', color)
            rPr = r._r.get_or_add_rPr()
            ea = rPr.find(qn('a:ea'))
            if ea is None:
                ea = rPr.makeelement(qn('a:ea'), {}); rPr.append(ea)
            ea.set('typeface', opts.get('font', font))
    return tb

def header(s, title, sub=None, num=None):
    rect(s, 0, 0, SW, Inches(0.12), BRONZE)
    text(s, Inches(0.55), Inches(0.32), Inches(11.5), Inches(0.9),
         title, size=30, color=NAVY, bold=True, font=SERIF)
    if sub:
        text(s, Inches(0.58), Inches(1.12), Inches(11.8), Inches(0.5),
             sub, size=14, color=MUTED)
    if num:
        text(s, Inches(12.35), Inches(0.45), Inches(0.7), Inches(0.5),
             num, size=13, color=BRONZE, bold=True, align=PP_ALIGN.RIGHT)

def bullets(s, x, y, w, h, items, size=17, gap=8, color=DARK, mark='▪'):
    paras = []
    for it in items:
        if isinstance(it, tuple):
            head, rest = it
            paras.append([(mark + ' ', {'color': BRONZE, 'bold': True, 'size': size}),
                          (head, {'bold': True, 'size': size, 'color': color}),
                          (rest, {'size': size, 'color': color})])
        else:
            paras.append([(mark + ' ', {'color': BRONZE, 'bold': True, 'size': size}),
                          (it, {'size': size, 'color': color})])
    return text(s, x, y, w, h, paras, line_spacing=1.12, space_after=gap)

def pic(s, path, x, y, w=None, h=None, caption=None, cap_color=MUTED):
    s.shapes.add_picture(path, x, y, width=w, height=h)
    if caption:
        text(s, x, Emu(int(y) + (int(h) if h else 0) + Emu(Int_in(0.06))), w, Inches(0.35),
             caption, size=12, color=cap_color, align=PP_ALIGN.CENTER)

def Int_in(v): return int(Inches(v))

# ================================================================ 1. Title
s = slide(NAVY)
rect(s, 0, 0, SW, Inches(0.18), BRONZE)
rect(s, Inches(0.9), Inches(2.02), Inches(1.1), Pt(3), BRONZE)
text(s, Inches(0.9), Inches(1.25), Inches(11.5), Inches(0.5),
     'TAIZHOU UNIVERSITY  ·  FINAL YEAR PROJECT', size=17, color=BRONZE_LT, bold=True)
text(s, Inches(0.9), Inches(2.2), Inches(11.6), Inches(1.9),
     'CampusEase: Design and Development of an Intelligent Campus Service Platform '
     'for International Students', size=37, color=WHITE, bold=True, font=SERIF, line_spacing=1.1)
text(s, Inches(0.9), Inches(4.05), Inches(11.6), Inches(0.45),
     'PROPOSAL DEFENSE', size=20, color=BRONZE_LT, bold=True)
text(s, Inches(0.9), Inches(5.0), Inches(11.0), Inches(1.6), [
    [('Student: ', {'bold': True, 'color': BRONZE_LT}), ('SAJID Muhammad', {'color': IVORY})],
    [('Student ID: ', {'bold': True, 'color': BRONZE_LT}), ('2362720019', {'color': IVORY})],
    [('Class: ', {'bold': True, 'color': BRONZE_LT}), ('23 Computer (Autumn) Class 1', {'color': IVORY})],
    [('School: ', {'bold': True, 'color': BRONZE_LT}), ('School of Artificial Intelligence', {'color': IVORY})],
], size=16, line_spacing=1.4, space_after=4)
text(s, Inches(0.9), Inches(6.75), Inches(11.0), Inches(0.45),
     'Supervisor: ____________      October 2026', size=15, color=MUTED)

# ================================================================ 2. Outline
s = slide()
header(s, 'Outline', 'What this defense covers', '02')
items = [
    ('1. Background & Motivation', ' — why international students need this platform'),
    ('2. Problem Statement', ' — gaps in existing campus services'),
    ('3. Literature Review Summary', ' — what previous research tells us'),
    ('4. Research Objectives & Key Issues', ' — what this project will achieve'),
    ('5. Proposed System & Architecture', ' — CampusEase in three layers'),
    ('6. Technical Approach', ' — web stack, Firebase, the intelligent FAQ engine'),
    ('7. Live System Demo', ' — screenshots of the working platform'),
    ('8. Innovation, Schedule & Feasibility', ' — contributions, timeline, expected outcomes'),
]
bullets(s, Inches(0.9), Inches(1.75), Inches(11.5), Inches(5.2), items, size=18, gap=14)

# ================================================================ 3. Background
s = slide()
header(s, 'Background & Motivation', 'International students need a unified bilingual campus service', '03')
bullets(s, Inches(0.7), Inches(1.6), Inches(6.1), Inches(5.3), [
    ('Growing mobility', ' — China hosted 492,185 international students from 196 countries in 2018, among the largest destinations in Asia.'),
    ('National policy push', ' — Education Informatization 2.0 and Order No. 42 digitalize campus services and standardize international student management.'),
    ('Language barrier', ' — most campus systems provide Chinese-only interfaces and content.'),
    ('Complex procedures', ' — enrollment registration, visa & residence permit, course selection, dormitory, insurance — each in a different system.'),
    ('Fragmented information', ' — students rely on word of mouth and social networks instead of official channels.'),
], size=15.5, gap=10)
pic(s, f'{FIGS}/fig1_students.png', Inches(7.05), Inches(1.7), w=Inches(5.7),
    caption='Fig. 1  International students in China, 2008–2023 (MOE statistics)')

# ================================================================ 4. Problem Statement
s = slide()
header(s, 'Problem Statement', 'Four gaps identified in existing campus services', '04')
bullets(s, Inches(0.7), Inches(1.6), Inches(6.3), Inches(5.3), [
    ('Functional fragmentation', ' — enrollment, courses, dorm, library and news are scattered across separate websites and mini-programs.'),
    ('Language barrier', ' — Chinese-only interfaces exclude precisely the students who most need guidance.'),
    ('Weak offline usability', ' — most platforms assume continuous connectivity; students arriving from abroad often have no network yet.'),
    ('Security & privacy gaps', ' — many student-facing apps lack role-based access control and clear privacy policies (PIPL).'),
], size=16, gap=14)
pic(s, f'{FIGS}/fig3_challenges.png', Inches(7.2), Inches(1.75), w=Inches(5.4),
    caption='Fig. 3  Challenges most frequently reported in the reviewed studies')

# ================================================================ 5. Literature Review
s = slide()
header(s, 'Literature Review Summary', 'What previous research tells us', '05')
bullets(s, Inches(0.7), Inches(1.6), Inches(7.3), Inches(5.3), [
    ('Smart campus frameworks', ' (Dong et al.; Min-Allah & Alrashed): layered architectures exist, but deployments stay technology-driven and fragmented.'),
    ('International student information behavior', ' (Sin & Kim; Ward & Kennedy): bureaucratic procedures dominate; clear guidance speeds adaptation.'),
    ('Educational chatbots', ' (Okonkwo & Ade-Ibijola; Kasneci et al.): rule-based systems are cheap and safe but limited; LLMs are powerful yet risky.'),
    ('Notifications & recommendation', ' (Pielot et al.; Resnick & Varian): timely, relevant pushes are highly valued.'),
    ('Cloud backends & security', ' (Firebase; PIPL/FERPA/GDPR): BaaS gives real-time + scaling at low cost; data protection is mandatory.'),
], size=15.5, gap=10)
pic(s, f'{FIGS}/fig5_themes_pie.png', Inches(8.15), Inches(1.85), w=Inches(4.5),
    caption='Fig. 5  Reviewed literature by theme')

# ================================================================ 6. Objectives
s = slide()
header(s, 'Research Objectives', 'Five objectives guide the project', '06')
objs = [
    ('Investigate', ' existing smart campus systems and digital services, and identify their gaps.'),
    ('Design', ' a three-layer bilingual-by-design architecture with role-based access control.'),
    ('Implement', ' the core modules: enrollment guidance, campus map, events & recommendation, FAQ assistant, academic info, admin panel.'),
    ('Integrate', ' the Firebase cloud backend with a zero-setup demo mode, packaged as an offline-capable PWA.'),
    ('Evaluate', ' the system through functional, bilingual and usability testing.'),
]
bullets(s, Inches(0.8), Inches(1.7), Inches(11.7), Inches(5.4), objs, size=17, gap=16)

# ================================================================ 7. Key Issues
s = slide()
header(s, 'Key Issues to Be Addressed', 'The hard problems of the project', '07')
bullets(s, Inches(0.8), Inches(1.7), Inches(11.7), Inches(5.4), [
    ('Bilingual knowledge base', ' — building and maintaining a curated Chinese/English FAQ base with matched keywords.'),
    ('Offline FAQ engine accuracy', ' — weighted keyword matching with bilingual tokenization (English words, Chinese bigrams) and confidence thresholds.'),
    ('Role-based security', ' — student vs. administrator separation with Firestore security rules and hashed credentials.'),
    ('Cross-cultural UX', ' — a restrained, editorial design that feels trustworthy to users from many countries.'),
    ('Cost & scale', ' — keep development and operations within the reach of one student project (BaaS + demo mode).'),
], size=17, gap=16)

# ================================================================ 8. Proposed System
s = slide()
header(s, 'Proposed System: CampusEase', 'One bilingual platform for the whole student journey', '08')
mods = [
    ('Enrollment Guidance', 'document checklist · visa & residence permit guide · deadline reminders'),
    ('Campus Life', 'interactive bilingual map · pulsing pins · animated routes · service guide'),
    ('Events & Notifications', 'bilingual feed · content-based personalized recommendation · announcements'),
    ('Intelligent FAQ Assistant', 'offline weighted matching engine · answers in Chinese or English · contact fallback'),
    ('Academic Information', 'courses · academic calendar · downloads'),
    ('Administrator Panel', 'bilingual moderation of events, announcements and the FAQ knowledge base'),
]
bullets(s, Inches(0.8), Inches(1.65), Inches(11.8), Inches(5.5), mods, size=16.5, gap=13)

# ================================================================ 9. Architecture
s = slide()
header(s, 'System Architecture', 'Three layers: presentation, application, data', '09')
pic(s, f'{FIGS}/fig6_architecture.png', Inches(1.55), Inches(1.75), w=Inches(10.2),
    caption='Fig. 6  Three-layer architecture of the CampusEase platform')

# ================================================================ 10. Frontend
s = slide()
header(s, 'Technical Approach — Frontend', 'A modern, bilingual, offline-capable web application', '10')
bullets(s, Inches(0.8), Inches(1.7), Inches(7.1), Inches(5.4), [
    ('Vue.js 3 + Pinia', ' — component-based UI with reactive state management.'),
    ('Element Plus', ' — a complete component library with Chinese and English locale support.'),
    ('HTML5 / CSS3 / JavaScript (ES6)', ' — no native dependency; runs in every modern browser.'),
    ('Bilingual by design', ' — every label and content item is authored in Chinese and English; language toggle persists.'),
    ('PWA', ' — service worker caches the app shell and the FAQ seed data for offline use; installable on phones and PCs.'),
    ('Cinematic design system', ' — navy / ivory / bronze academic theme with restrained motion (kenburns, parallax, blur entrances).'),
], size=16, gap=12)
pic(s, f'{SHOTS}/home.png', Inches(8.1), Inches(1.75), w=Inches(4.6),
    caption='Live hero section of the running platform')

# ================================================================ 11. Backend + FAQ engine
s = slide()
header(s, 'Technical Approach — Backend & Intelligent FAQ Engine', 'Firebase cloud platform + an offline matching algorithm', '11')
bullets(s, Inches(0.8), Inches(1.6), Inches(6.6), Inches(5.5), [
    ('Firebase Authentication', ' — student & administrator accounts, hashed passwords.'),
    ('Cloud Firestore', ' — guides, events, announcements, FAQ entries, POIs, profiles.'),
    ('Realtime Database + Cloud Messaging', ' — live messages and deadline push reminders.'),
    ('Demo mode', ' — the same data-layer API on localStorage, so the system runs with zero cloud setup.'),
    ('FAQ engine', ' — tokenize query (EN words + ZH bigrams, stop-word removal) → score entries by token coverage + phrase bonuses → rank by match % → ≥30% answer, ≥12% suggestions, else contact fallback.'),
], size=15.5, gap=11)
pic(s, f'{FIGS}/fig4_backend_radar.png', Inches(7.7), Inches(1.85), w=Inches(4.9),
    caption='Fig. 4  Backend architecture comparison')

# ================================================================ 12. Demo A
s = slide()
header(s, 'Live System Demo — Home & Campus Map', 'The working platform (demo accounts)', '12')
pic(s, f'{SHOTS}/home.png', Inches(0.55), Inches(1.75), w=Inches(6.0), caption='Home: cinematic hero, deadlines, quick links')
pic(s, f'{SHOTS}/campus.png', Inches(6.85), Inches(1.75), w=Inches(6.0), caption='Campus map: pulsing pins + animated route')

# ================================================================ 13. Demo B
s = slide()
header(s, 'Live System Demo — FAQ Assistant & Events', 'Intelligent bilingual answers and personalized events', '13')
pic(s, f'{SHOTS}/faq.png', Inches(0.55), Inches(1.75), w=Inches(6.0), caption='FAQ assistant: offline engine, match scores, quick questions')
pic(s, f'{SHOTS}/events.png', Inches(6.85), Inches(1.75), w=Inches(6.0), caption='Events: categories + content-based recommendation')

# ================================================================ 14. Innovation
s = slide()
header(s, 'Innovation Points', 'What makes this project different', '14')
bullets(s, Inches(0.8), Inches(1.7), Inches(11.7), Inches(5.4), [
    ('Bilingual-by-design', ' — not machine-translated afterwards: every feature, label and answer is authored in Chinese and English.'),
    ('Offline-first intelligence', ' — the FAQ engine and seed knowledge base run entirely in the browser through the PWA cache.'),
    ('Zero-setup architecture', ' — dual data layer (Firebase / localStorage demo mode) lets anyone run the full system instantly.'),
    ('Integrated student journey', ' — one platform from arrival documents to graduation, replacing six fragmented systems.'),
    ('Design as a differentiator', ' — a premium cinematic university aesthetic instead of a typical SaaS look.'),
], size=17, gap=15)

# ================================================================ 15. Schedule
s = slide()
header(s, 'Research Plan & Schedule', 'One academic year, seven stages', '15')
rows = [
    ('Semester 6, W17–18', 'Topic selection and project assignment'),
    ('Semester 7, W1–7', 'Literature collection & review, technology analysis, proposal report'),
    ('Semester 7, W8–14', 'System architecture design, database design, core module implementation'),
    ('Semester 7, W15–18', 'Application development, system testing, first thesis draft'),
    ('Semester 8, W1–4', 'Performance optimization, feature improvement, second draft'),
    ('Semester 8, W5–7', 'Thesis finalization, documentation, defense presentation'),
    ('Semester 8, W8–9', 'Graduation defense and revisions'),
]
tbl_shape = s.shapes.add_table(len(rows) + 1, 2, Inches(0.9), Inches(1.7), Inches(11.5), Inches(5.2))
tbl = tbl_shape.table
tbl.columns[0].width = Inches(3.4)
tbl.columns[1].width = Inches(8.1)
hdr = tbl.rows[0]
for i, htxt in enumerate(['Period', 'Tasks']):
    c = hdr.cells[i]
    c.text = htxt
    c.fill.solid(); c.fill.fore_color.rgb = NAVY
    p = c.text_frame.paragraphs[0]
    p.runs[0].font.size = Pt(16); p.runs[0].font.bold = True
    p.runs[0].font.color.rgb = WHITE; p.runs[0].font.name = SANS
for ri, (period, tasks) in enumerate(rows, start=1):
    for ci, val in enumerate([period, tasks]):
        c = tbl.rows[ri].cells[ci]
        c.text = val
        c.fill.solid()
        c.fill.fore_color.rgb = PAPER if ri % 2 else IVORY
        p = c.text_frame.paragraphs[0]
        p.runs[0].font.size = Pt(14.5); p.runs[0].font.color.rgb = DARK
        p.runs[0].font.name = SANS
        if ci == 0:
            p.runs[0].font.bold = True
            p.runs[0].font.color.rgb = NAVY

# ================================================================ 16. Outcomes & feasibility
s = slide()
header(s, 'Expected Outcomes & Feasibility', 'Deliverables and why this plan will work', '16')
bullets(s, Inches(0.8), Inches(1.65), Inches(11.7), Inches(3.0), [
    ('Deliverables', ' — a fully working bilingual web platform with source code, test records, documentation and the graduation thesis.'),
    ('Feasibility', ' — mature free technologies (Vue, Firebase, Leaflet); the intelligent engine runs in the browser; demo mode removes infrastructure cost; scope sized for one developer in one academic year.'),
], size=16.5, gap=12)
text(s, Inches(0.8), Inches(4.85), Inches(11.7), Inches(0.5),
     'Expected performance targets', size=16, color=NAVY, bold=True, font=SERIF)
bullets(s, Inches(0.8), Inches(5.3), Inches(11.7), Inches(1.6), [
    'FAQ assistant answers ≥ 12 of 15 representative bilingual questions confidently (≥30% match) and falls back safely otherwise.',
    'All seven core pages pass functional tests at phone, tablet and desktop widths; offline mode verified with the network disabled.',
], size=15, gap=8)

# ================================================================ 17. Thanks
s = slide(NAVY)
rect(s, 0, 0, SW, Inches(0.18), BRONZE)
text(s, Inches(1.0), Inches(2.55), Inches(11.3), Inches(1.2),
     'Thank You', size=56, color=WHITE, bold=True, font=SERIF, align=PP_ALIGN.CENTER)
text(s, Inches(1.0), Inches(3.75), Inches(11.3), Inches(0.6),
     'Questions & Suggestions Welcome', size=22, color=BRONZE_LT, bold=True, align=PP_ALIGN.CENTER)
text(s, Inches(1.0), Inches(4.9), Inches(11.3), Inches(1.2), [
    [('CampusEase — Design and Development of an Intelligent Campus Service Platform for International Students', {'color': IVORY})],
    [('SAJID Muhammad · 2362720019 · School of Artificial Intelligence', {'color': MUTED})],
], size=16, align=PP_ALIGN.CENTER, line_spacing=1.5)

OUT = 'D:/sajid/thesis sajid/CampusEase_Proposal_Defense.pptx'
try:
    prs.save(OUT)
    print('saved:', OUT, '| slides:', len(prs.slides.__iter__.__self__._sldIdLst))
except PermissionError:
    alt = OUT.replace('.pptx', '_v2.pptx')
    prs.save(alt)
    print('LOCKED - saved as:', alt, '| slides:', len(prs.slides.__iter__.__self__._sldIdLst))
