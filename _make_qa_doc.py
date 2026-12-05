# -*- coding: utf-8 -*-
"""Expected defense questions & answers — Word document for CampusEase."""
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn

NAVY = RGBColor(0x1C, 0x2B, 0x3E)
BRONZE = RGBColor(0x8F, 0x76, 0x48)
DARK = RGBColor(0x23, 0x2A, 0x33)
LATIN = 'Times New Roman'
EA = '宋体'

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.0), Cm(29.7)
sec.top_margin = sec.bottom_margin = Cm(2.54)
sec.left_margin = sec.right_margin = Cm(3.0)

normal = doc.styles['Normal']
normal.font.name = LATIN
normal.font.size = Pt(12)
normal.element.rPr.rFonts.set(qn('w:eastAsia'), EA)
normal.paragraph_format.line_spacing = 1.5
normal.paragraph_format.space_after = Pt(0)

def para(text, size=12, bold=False, color=DARK, align=None, before=0, after=0, ls=1.5):
    p = doc.add_paragraph()
    p.paragraph_format.line_spacing = ls
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    if align is not None:
        p.alignment = align
    r = p.add_run(text)
    r.font.name = LATIN
    r._element.rPr.rFonts.set(qn('w:eastAsia'), EA)
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.color.rgb = color
    return p

def h1(text):
    para(text, size=15, bold=True, color=NAVY, before=16, after=6)

def qa(q, a):
    p = doc.add_paragraph()
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.space_before = Pt(8)
    r = p.add_run('Q: ' + q)
    r.font.name = LATIN; r._element.rPr.rFonts.set(qn('w:eastAsia'), EA)
    r.font.size = Pt(12); r.font.bold = True; r.font.color.rgb = NAVY
    p2 = doc.add_paragraph()
    p2.paragraph_format.line_spacing = 1.5
    p2.paragraph_format.space_after = Pt(2)
    r2 = p2.add_run('A: ' + a)
    r2.font.name = LATIN; r2._element.rPr.rFonts.set(qn('w:eastAsia'), EA)
    r2.font.size = Pt(12); r2.font.color.rgb = DARK

# ---------------- cover ----------------
para('CampusEase', size=26, bold=True, color=NAVY, align=WD_ALIGN_PARAGRAPH.CENTER, before=24, after=0)
para('Design and Development of an Intelligent Campus Service Platform for International Students',
     size=15, color=DARK, align=WD_ALIGN_PARAGRAPH.CENTER, after=10)
para('Expected Defense Questions and Model Answers', size=18, bold=True, color=BRONZE,
     align=WD_ALIGN_PARAGRAPH.CENTER, after=8)
para('SAJID Muhammad  ·  2362720019  ·  23 Computer (Autumn) Class 1', size=12, color=DARK,
     align=WD_ALIGN_PARAGRAPH.CENTER, after=4)
para('School of Artificial Intelligence, Taizhou University', size=12, color=DARK,
     align=WD_ALIGN_PARAGRAPH.CENTER, after=16)

para('How to use this document', size=13, bold=True, color=NAVY)
para('Each section covers one topic the committee is likely to ask about. Answers are written '
     'short enough to speak in 30–60 seconds. Read the 30-second summary aloud until it is fluent; '
     'the rest of the answers build on it.', after=6)

h1('0. The 30-second project summary')
para('CampusEase is a web-based intelligent campus service platform for international students. '
     'It unifies enrollment guidance with visa reminders, an interactive bilingual campus map, '
     'event notifications with personalized recommendation, an intelligent FAQ assistant that works '
     'offline, and academic information — all in Chinese and English. The front end is built with '
     'Vue.js 3, Element Plus and Pinia; the backend uses the Firebase cloud platform with a '
     'zero-setup demo mode, and the application is packaged as a progressive web app so the core '
     'services keep working without a network.', after=8)

h1('1. Motivation and background')
qa('Why did you choose this topic?',
   'As an international student I experienced the problem myself: campus information is scattered '
   'across many Chinese-only systems, and procedures such as visas and enrollment are hard to '
   'follow in a second language. China hosts hundreds of thousands of international students, so a '
   'single bilingual platform solves a real, widely felt problem.')
qa('Who are the users of the system and what do they need most?',
   'Two roles: international students, who need enrollment guidance, deadline reminders, campus '
   'navigation, events and quick answers; and administrators, who need to publish and moderate '
   'bilingual content. The most critical needs are deadlines — visa, residence permit, fees — and '
   'finding information without a language barrier.')
qa('What problem does the system solve that existing tools do not?',
   'Existing tools are fragmented single-function systems, mostly Chinese-only, and rarely work '
   'offline. CampusEase replaces them with one bilingual platform that covers the whole student '
   'journey, and its FAQ assistant and core content keep working offline through the PWA cache.')
qa('How is your project different from a general campus app or mini-program?',
   'Three differences: content is bilingual by design rather than machine-translated; the FAQ '
   'assistant runs on a transparent offline matching engine instead of a cloud service; and the '
   'dual data layer lets the whole system run with zero cloud setup.')

h1('2. System design and architecture')
qa('Describe the overall architecture of the system.',
   'It has three layers. The presentation layer is the Vue.js web client with a bilingual UI. The '
   'application layer contains six modules: enrollment guidance, campus life with the map, events '
   'and notifications, the FAQ assistant, academic information, and the administrator panel. The '
   'data layer is Firebase — Authentication, Cloud Firestore, the Realtime Database, Cloud Storage '
   'and Cloud Messaging — with a localStorage demo mode that implements the same interface.')
qa('Why did you choose a web application instead of a native mobile app?',
   'A web app needs no installation and runs on any device with a browser — phone, tablet or PC '
   'lab — which matches how students actually access campus services. The PWA technology adds '
   'offline caching and push notifications, so we get an app-like experience without maintaining '
   'separate Android and iOS codebases.')
qa('Why Vue.js and why Firebase?',
   'Vue.js is lightweight, has a gentle learning curve and a mature ecosystem — Element Plus '
   'components and Pinia state management fit the module scope. Firebase was chosen because it '
   'bundles authentication, database, real-time sync, storage and push messaging into one managed '
   'platform, which removes server administration and scales automatically at zero entry cost.')
qa('What happens when Firebase is not configured or the user is offline?',
   'The data layer detects the mode automatically: without a Firebase config it stores everything '
   'in localStorage, so every feature still works for demos and testing. Offline, the service '
   'worker serves the cached application shell and the FAQ seed knowledge base, so the assistant '
   'and core content remain usable; writes are made when connectivity returns.')
qa('How is the bilingual feature implemented technically?',
   'Every user-interface label comes from a bilingual dictionary keyed by the current language, '
   'and every content record stores parallel English and Chinese fields. The language choice is '
   'persisted and also switches the Element Plus component locale, so even date pickers and '
   'dialogs follow the selected language.')

h1('3. The intelligent FAQ assistant')
qa('Explain how the FAQ assistant works without any server-side AI.',
   'It is a rule-based weighted keyword-matching engine over a curated bilingual knowledge base. '
   'The question is tokenized — English words and Chinese bigrams after stop-word removal. Each '
   'entry is scored by two signals: token coverage, which measures how much of the question the '
   'entry\u2019s keywords explain, plus a bonus for full keyword phrases found in the question. '
   'Answers are ranked by match percentage.')
qa('What are the confidence thresholds and what happens below them?',
   'A score of 30% or more gives a confident answer; between 12% and 30% the assistant shows the '
   'top three matching questions so the student can pick the right one; below 12% it does not '
   'guess — it shows the contact details of the International Student Office. This follows the '
   'literature: symptom-checker-style assistants must assist, not replace, the real office.')
qa('Why rule-based instead of a large language model?',
   'Three reasons. First, reliability: a rule-based engine never hallucinates — its answers come '
   'only from the curated knowledge base. Second, cost and privacy: it runs entirely in the '
   'browser, offline, with no API fees. Third, the architecture keeps a clean upgrade path: the '
   'same module can later call an LLM for questions the rule base cannot cover.')
qa('How do you keep the knowledge base up to date?',
   'Through the administrator panel: administrators add, edit or remove bilingual FAQ entries, '
   'each with its own keyword list, in both languages. All published content is moderated there '
   'before it reaches students.')

h1('4. Campus map, events and recommendation')
qa('How does the campus map work and what is special about it?',
   'It uses the Leaflet library with OpenStreetMap tiles. Every campus place is a pulsing pin '
   'with a bilingual popup — name, description and opening hours — and an animated route line '
   'connects the main places, for example from the West Gate to the International Student Office, '
   'the library, the canteen and the dormitory.')
qa('How does the personalized event recommendation work?',
   'It is content-based matching: each event carries tags such as culture, Chinese, sports or '
   'career, and each student selects their interests in their profile. Events whose tags overlap '
   'the student\u2019s interests are ranked and shown in a "Recommended for you" section. A '
   'content-based approach avoids the cold-start problem of collaborative filtering for a small '
   'population, and collaborative signals can be added later when more interaction data exists.')
qa('How are deadline reminders delivered?',
   'Deadlines — visa, residence permit, fees, course selection — are stored per student with due '
   'dates and priority levels. The dashboard shows countdowns, urgent items pulse in red, and '
   'Firebase Cloud Messaging is the delivery channel for push reminders in the cloud mode.')

h1('5. Security and data protection')
qa('How is student data protected?',
   'Passwords are never stored in plain text. Authentication is handled by Firebase Authentication '
   'in cloud mode. Firestore security rules restrict every collection to the appropriate role, '
   'and the interface enforces the same separation with role-based dashboards: a student can only '
   'read content and manage their own checklist and deadlines; only administrators can publish or '
   'moderate content.')
qa('Which regulations does the design consider?',
   'The Personal Information Protection Law (PIPL) in China, which requires minimal collection '
   'and transparent use of personal data; FERPA in the United States; and the GDPR for European '
   'students. The document-oriented data model uses CEDS-aligned fields so future integration '
   'with official university systems stays feasible.')
qa('What is the difference between the two roles in the system?',
   'A student can view bilingual content, manage their document checklist, deadlines and '
   'interests, and ask the FAQ assistant. An administrator has an additional panel with four tabs '
   '— events, announcements, FAQ entries and users — where bilingual content is created, edited '
   'and deleted before publication.')

h1('6. Testing and evaluation')
qa('How did you test the system?',
   'Four levels. Functional testing of every module — registration and login, checklist, deadlines, '
   'events CRUD, FAQ answers, map pins and routes — using the demo student and administrator '
   'accounts. Bilingual testing of the FAQ engine with representative English and Chinese '
   'questions. Responsive testing at phone, tablet and desktop widths. And an offline test with '
   'the network disabled to verify the PWA cache and the FAQ engine.')
qa('How do you measure that the FAQ assistant is good enough?',
   'With a set of representative bilingual questions: a correct top answer with 30% or more match '
   'counts as confident; a safe fallback instead of a wrong answer is treated as acceptable '
   'behavior. The engine is transparent — every answer shows its match percentage — so quality '
   'problems in the knowledge base are easy to find and fix.')
qa('What are the measurable outcomes of the project?',
   'A fully working bilingual web platform with source code and documentation, passing all '
   'functional tests at three screen sizes; an FAQ assistant that confidently answers the seeded '
   'knowledge base in both languages; and a thesis documenting design, implementation and testing.')

h1('7. Limitations and future work')
qa('What are the main limitations of your system?',
   'The FAQ assistant is rule-based, so its coverage is limited to the curated knowledge base. '
   'The demo mode is intended for demonstration and testing, not production. The current version '
   'supports two languages and is developed and tested by a single student.')
qa('What is your future plan?',
   'Four steps: upgrade the FAQ module with an LLM-based assistant for out-of-scope questions; '
   'integrate with the university\u2019s official systems through CEDS-aligned interfaces; add more '
   'languages; and add real-time chat between students and office staff using the Realtime '
   'Database that the architecture already reserves for it.')

h1('8. Project management')
qa('How do you guarantee finishing on schedule?',
   'The plan has seven stages across semesters 6 to 8, each with a concrete deliverable. The '
   'current stage — literature review and proposal — is complete; architecture and core modules '
   'are already implemented as a running prototype, so the remaining risk is mainly polish, '
   'testing and thesis writing.')
qa('What was the most difficult part so far and how did you solve it?',
   'Making the FAQ assistant answer correctly in both English and Chinese. Chinese has no word '
   'separators, so I added bigram tokenization with stop-word removal and tuned the scoring to '
   'combine token coverage with phrase bonuses. The result is a transparent engine that reaches '
   '60–100% confidence on typical questions in both languages.')

para('', after=4)
para('End of document — good luck with your defense!', size=12, bold=True, color=BRONZE,
     align=WD_ALIGN_PARAGRAPH.CENTER)

OUT = 'D:/sajid/thesis sajid/Defense_Questions_Answers.docx'
try:
    doc.save(OUT)
    print('saved:', OUT)
except PermissionError:
    alt = OUT.replace('.docx', '_v2.docx')
    doc.save(alt)
    print('LOCKED - saved as:', alt)
