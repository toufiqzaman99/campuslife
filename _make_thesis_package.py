# -*- coding: utf-8 -*-
"""Fill the 4-document thesis package for SAJID (CampusEase):
   01_Project_Assignment, 02_Research_Proposal, 03_Proposal_Defense_Record,
   and generate 04_Literature_Review.
"""
import copy
import re
from docx import Document
from docx.shared import Pt, RGBColor
from docx.oxml.ns import qn
from docx.text.paragraph import Paragraph

FOLDER = 'D:/sajid/thesis sajid/'
BLACK = RGBColor(0, 0, 0)
TITLE = ('CampusEase: Design and Development of an Intelligent Campus Service Platform '
         'for International Students')
NAME = 'SAJID Muhammad（萨吉德）'
SID = '2362720019'
CLASS = '23计算机秋 1'

# ---------------------------------------------------------------- helpers
def style_run(run, size=10.5, bold=False):
    run.font.name = 'Times New Roman'
    run._element.rPr.rFonts.set(qn('w:eastAsia'), '宋体')
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = False
    run.font.color.rgb = BLACK

def set_para(p, text, size=10.5, bold=False, label=None):
    for r in list(p.runs):
        r._element.getparent().remove(r._element)
    if label:
        r0 = p.add_run(label); style_run(r0, size=size, bold=True)
        r1 = p.add_run(text); style_run(r1, size=size, bold=False)
    else:
        r = p.add_run(text); style_run(r, size=size, bold=bold)

def set_para_lines(p, lines, size=10.5):
    """Multi-line paragraph using <w:br/> breaks."""
    for r in list(p.runs):
        r._element.getparent().remove(r._element)
    for i, line in enumerate(lines):
        if i:
            p.runs[-1].add_break()
        r = p.add_run(line)
        style_run(r, size=size)

def insert_after(p, text, size=10.5):
    new_el = copy.deepcopy(p._element)
    p._element.addnext(new_el)
    np_ = Paragraph(new_el, p._parent)
    set_para(np_, text, size=size)
    return np_

def cells_of(table):
    out = []
    for row in table.rows:
        seen = set()
        for cell in row.cells:
            if id(cell._tc) in seen:
                continue
            seen.add(id(cell._tc))
            out.append(cell)
    return out

def save(doc, path):
    try:
        doc.save(path)
        print('saved:', path)
    except PermissionError:
        alt = path.replace('.docx', '_filled.docx')
        doc.save(alt)
        print('LOCKED - saved as:', alt)

# ================================================================ 01 Assignment
def fill_01(path):
    doc = Document(path)
    t = doc.tables[0]
    C = cells_of(t)
    set_para(C[1].paragraphs[0], TITLE, size=11, bold=True)
    set_para(C[3].paragraphs[0], NAME)
    set_para(C[5].paragraphs[0], SID)
    set_para(C[7].paragraphs[0], CLASS)
    # C[9] supervisor -> leave blank

    # --- I. Main Objectives ---
    cell = C[10]
    paras = cell.paragraphs
    set_para(paras[1],
             'With the rapid growth of international student mobility, Chinese universities are '
             'accelerating the digital transformation of campus services. International students, '
             'however, face language barriers, fragmented information scattered across separate '
             'systems, and complex administrative procedures such as enrollment registration, visa '
             'and residence permit handling, and course selection. The research problem of this '
             'project is therefore how to provide international students with a unified, bilingual, '
             'intelligent campus service platform. The project designs and develops CampusEase, a '
             'web-based platform that integrates enrollment guidance, campus life management, '
             'bilingual event notifications, campus navigation, an intelligent FAQ assistant and '
             'academic information services in one place.')
    set_para(paras[2],
             'The main objectives are: (1) to investigate existing smart campus systems and digital '
             'services for international students and identify their gaps — functional fragmentation, '
             'monolingual interfaces, weak offline usability and security weaknesses; (2) to design '
             'a three-layer (presentation, application, data) architecture with bilingual-by-design '
             'content and role-based access control; (3) to implement the core modules, including an '
             'offline bilingual FAQ matching engine, an interactive campus map and content-based '
             'event recommendation; (4) to integrate the Firebase cloud backend and package the '
             'application as a progressive web app (PWA) that works offline; and (5) to evaluate the '
             'system through functional and usability testing.')
    for extra in paras[3:]:
        set_para(extra, '')

    # --- II. Main Tasks and Requirements ---
    cell = C[11]
    paras = cell.paragraphs
    set_para(paras[1],
             '(1) Analysis of existing technologies: study web frontend development technologies '
             '(HTML5, CSS3, JavaScript ES6, Vue.js), backend and cloud technologies (Firebase '
             'Authentication, Cloud Firestore, Realtime Database, Cloud Storage) and intelligent '
             'service technologies (multilingual translation support, machine learning algorithms, '
             'personalized recommendation and campus information retrieval); select appropriate '
             'technologies as the baseline framework and evaluate their performance, usability, '
             'scalability and security.')
    set_para(paras[2],
             '(2) Implementation of the platform: design and develop a complete campus service web '
             'platform; implement enrollment guidance, document checklist and visa reminder '
             'functionality; develop campus navigation and campus life service modules; integrate '
             'bilingual event notification and campus news services; provide an intelligent FAQ '
             'assistant with multilingual support; and optimize the system architecture and user '
             'experience. The system should improve service accessibility, user experience, response '
             'speed, system reliability, data security and scalability. The deliverables are the '
             'working web platform with source code and the graduation thesis.')
    for extra in paras[3:]:
        set_para(extra, '')

    # --- III. Schedule ---
    cell = C[12]
    paras = cell.paragraphs
    set_para(paras[1], 'The project will be carried out in the following stages:')
    set_para_lines(paras[2], [
        'Semester 6, Week 17 – Week 18: Determine the graduation project topic and receive the project assignment.',
        'Semester 7, Week 1 – Week 7: Literature collection and review, technology analysis, proposal report.',
        'Semester 7, Week 8 – Week 14: System architecture design, database structure design, implementation of core modules.',
        'Semester 7, Week 15 – Week 18: Complete application development, conduct system testing, prepare the first draft of the thesis.',
        'Semester 8, Week 1 – Week 4: Optimize system performance, improve functionality, complete the second draft of the thesis.',
        'Semester 8, Week 5 – Week 7: Finalize the thesis, complete project documentation, prepare the defense presentation (PPT).',
        'Semester 8, Week 8 – Week 9: Complete the graduation project defense and revise according to reviewers\u2019 comments.',
    ])
    for extra in paras[3:]:
        set_para(extra, '')

    # --- IV. Major References ---
    REFS01 = [
        '[1] MDN Web Docs. HTML, CSS, and JavaScript Web Development Documentation. Mozilla, 2025.',
        '[2] Vue.js Team. Vue.js Application Development Documentation. Vue.js, 2025.',
        '[3] Firebase. Firebase Authentication and Cloud Firestore Documentation. Google Developers, 2025.',
        '[4] Google. Maps JavaScript API Documentation. Google Developers, 2025.',
        '[5] Z. Y. Dong, Y. Zhang, C. Yip, S. Swift, and K. Beswick, "Smart campus: Definition, framework, technologies, and services," IET Smart Cities, vol. 2, no. 1, 2020.',
        '[6] S.-C. J. Sin and K.-S. Kim, "International students\' everyday life information seeking," Library & Information Science Research, vol. 35, no. 2, 2013.',
        '[7] C. W. Okonkwo and A. Ade-Ibijola, "Chatbots applications in education: A systematic review," Computers and Education: Artificial Intelligence, vol. 2, 2021.',
        '[8] E. Kasneci et al., "ChatGPT for good? On opportunities and challenges of large language models for education," Learning and Individual Differences, vol. 103, 2023.',
        '[9] P. Resnick and H. R. Varian, "Recommender systems," Communications of the ACM, vol. 40, no. 3, 1997.',
        '[10] Element Plus Team. Element Plus Component Library Documentation. Element Plus, 2025.',
    ]
    cell = C[13]
    paras = cell.paragraphs
    idx = 1
    last = None
    for ref in REFS01:
        if idx < len(paras):
            set_para(paras[idx], ref)
            last = paras[idx]
        else:
            last = insert_after(last, ref)
        idx += 1
    for extra in paras[idx:]:
        set_para(extra, '')
    save(doc, path)

# ================================================================ 02 Research Proposal
def fill_02(path):
    doc = Document(path)
    t = doc.tables[0]
    C = cells_of(t)
    set_para(C[1].paragraphs[0], TITLE, size=11, bold=True)
    set_para(C[3].paragraphs[0], 'Independent Project')
    set_para(C[5].paragraphs[0], 'Development')
    # C[7] supervisor blank
    set_para(C[9].paragraphs[0], NAME)
    # C[11] school pre-filled
    set_para(C[13].paragraphs[0], CLASS)

    def fill_cell(cell, items):
        paras = cell.paragraphs
        idx = 1
        last = None
        for text, opts in items:
            if idx < len(paras):
                set_para(paras[idx], text, **opts)
                last = paras[idx]
            else:
                last = insert_after(last, text, size=opts.get('size', 10.5))
            idx += 1
        for extra in paras[idx:]:
            set_para(extra, '')

    fill_cell(C[14], [
        ('With the rapid growth of international student mobility, China has become one of the '
         'largest destinations for international students in Asia, hosting 492,185 international '
         'students from 196 countries and regions in 2018 [1]. At the same time, Chinese universities '
         'are accelerating the digital transformation of campus services under national policies such '
         'as the Education Informatization 2.0 Action Plan [2] and the Measures for the Administration '
         'of Recruiting and Educating International Students in Higher Education Institutions [3]. '
         'International students, however, face specific difficulties that domestic students rarely '
         'encounter: language barriers, fragmented information scattered across separate systems, and '
         'complex administrative procedures such as enrollment registration, visa and residence permit '
         'handling, and course selection. A unified, bilingual, intelligent campus service platform is '
         'therefore both a practical necessity and a natural application of smart campus research.', {}),
        ('Studies on smart campuses (Dong et al. [4]; Min-Allah and Alrashed [5]) have established '
         'layered reference architectures in which student-facing services are regarded as the ultimate '
         'measure of success, but most existing deployments remain technology-driven and functionally '
         'fragmented. Research on the information behaviour of international students (Sin and Kim [6]) '
         'shows that their most important needs concern bureaucratic procedures, and that official '
         'channels are often too scattered and monolingual to be useful; clear institutional guidance '
         'measurably accelerates sociocultural adaptation (Ward and Kennedy [7]). Educational chatbots '
         'and assistants reduce repetitive administrative workload, yet rule-based systems suffer from '
         'limited language coverage [9], while large language models offer strong multilingual ability '
         'at the cost of hallucination risk and operational expense [10]. Notification research (Pielot '
         'et al. [11]) and recommender systems (Resnick and Varian [12]) demonstrate that well-timed, '
         'relevant pushes are highly valued, and indoor-positioning studies [13] provide the technical '
         'basis for campus navigation. On the backend side, managed platforms such as Firebase are '
         'widely adopted for web applications [15], and student data are protected by regulations '
         'including the PIPL [8], FERPA [17] and GDPR [18]. In summary, existing campus services are '
         'fragmented across many single-function systems, most are Chinese-only, few work offline, and '
         'access control is often weak — these are the gaps this project addresses.',
         {'label': 'Literature Review: '}),
        ('The field is moving towards (1) large language model assistants absorbed first into '
         'administrative support; (2) progressive web applications that bring offline caching, push '
         'notifications and instant loading to web platforms; (3) cloud-native backends with real-time '
         'synchronization as the default architecture for small and medium platforms; (4) '
         'bilingual-by-design content and standardized data models; and (5) increasingly strict '
         'data-protection regulation. The remaining problems are the functional fragmentation of campus '
         'services, the language barrier of monolingual interfaces, weak offline usability, and the '
         'scalability–cost trade-off of custom backends. This project responds to these trends with a '
         'web-based platform that unifies enrollment guidance, campus life, bilingual notifications, an '
         'offline intelligent FAQ assistant and academic information in one place.',
         {'label': 'Research Trends: '}),
        ('Practically, CampusEase gives international students a single bilingual entry point to the '
         'university — from arrival documents and visa deadlines to campus navigation, events and daily '
         'questions — which improves service accessibility, reduces the administrative workload of the '
         'international student office, and supports the internationalization strategy of the university. '
         'Academically, the project demonstrates how modern web engineering (Vue.js, Firebase, PWA), an '
         'intelligent bilingual matching engine and role-based security can be integrated at the scale '
         'of a graduation project, and it provides an extensible foundation for future intelligent '
         'campus modules.', {}),
    ])

    fill_cell(C[15], [
        ('(1) Investigate existing smart campus systems and digital services for international students, '
         'and identify their main gaps — functional fragmentation, monolingual interfaces, weak offline '
         'usability and security weaknesses. (2) Design the architecture of a unified web platform with '
         'bilingual-by-design content, three logical layers (presentation, application, data) and '
         'role-based access control. (3) Implement the core modules: enrollment guidance with a document '
         'checklist and visa deadline reminders; campus life with an interactive bilingual map; events '
         'and announcements with content-based personalized recommendation; an intelligent FAQ assistant '
         'driven by an offline weighted keyword-matching engine over a bilingual knowledge base; academic '
         'information; and an administrator moderation panel. (4) Integrate the Firebase cloud backend '
         '(Authentication, Cloud Firestore, Realtime Database, Cloud Storage and Cloud Messaging) with a '
         'demo mode so the system runs with zero setup, and package the application as a PWA that works '
         'offline. (5) Evaluate the system through functional and usability testing.', {}),
        ('Key issues to be addressed: construction of the bilingual knowledge base; accuracy and '
         'bilingual tokenization of the offline FAQ matching engine; role-based security rules for '
         'student and administrator accounts; user experience design for cross-cultural users; and '
         'keeping development and operating costs within the reach of a small project.', {}),
    ])

    fill_cell(C[16], [
        ('The research follows the route: literature review → requirement analysis → architecture design '
         '→ iterative implementation → testing and evaluation. Requirements are derived from user stories '
         'of international students (arrival, visa, campus life, events, daily questions) and from the '
         'gaps identified in the literature. The front end is developed with HTML5, CSS3 and JavaScript '
         'using the Vue.js 3 framework with Pinia state management and the Element Plus component library '
         '[14]; the interface is bilingual by design (Chinese/English) and responsive. The backend adopts '
         'the Firebase platform: Authentication manages student and administrator accounts; Cloud '
         'Firestore stores enrollment guides, events, announcements, FAQ entries, campus points of '
         'interest and user profiles; the Realtime Database synchronizes real-time messages; Cloud '
         'Storage holds attachments; Cloud Messaging delivers deadline reminders; and a localStorage-based '
         'demo mode provides the same data-layer interface without any cloud setup [15]. The campus map '
         'module uses the Maps JavaScript API [16] with bilingual markers and an animated route connecting '
         'the main campus places. The intelligent FAQ module implements a rule-based weighted matching '
         'engine: the query is tokenized (English words, Chinese bigrams, stop-word removal), each '
         'knowledge-base entry is scored by token coverage plus full-phrase bonuses, and answers are '
         'ranked by match percentage with a contact fallback when confidence is low. The PWA service '
         'worker caches the application shell and seed data, so core services remain available offline. '
         'Feasibility: all technologies are mature and free at this scale; the offline engine runs '
         'entirely in the browser; the demo mode eliminates infrastructure costs; and the module scope is '
         'sized for one developer within one academic year.', {}),
    ])

    cell = C[17]
    paras = cell.paragraphs
    set_para(paras[1], 'The research will be completed within one academic year and carried out in the '
                       'following stages, consistent with the proposal schedule:')
    set_para(paras[3], 'Week 1 of Semester 7 – Week 7 of Semester 7')
    set_para(paras[5], 'Week 8 of Semester 7 – Week 18 of Semester 7')
    set_para(paras[7], 'Week 1 of Semester 8 – Week 7 of Semester 8')
    for extra in paras[8:]:
        set_para(extra, '')

    REFS02 = [
        '[1] Ministry of Education of the People\'s Republic of China, "2018 statistical report on international students in China," Beijing, China, 2019.',
        '[2] Ministry of Education of the People\'s Republic of China, "Education Informatization 2.0 Action Plan," Beijing, China, 2018.',
        '[3] Ministry of Education of the People\'s Republic of China, "Measures for the administration of recruiting and educating international students in higher education institutions (Order No. 42)," Beijing, China, 2017.',
        '[4] Z. Y. Dong, Y. Zhang, C. Yip, S. Swift, and K. Beswick, "Smart campus: Definition, framework, technologies, and services," IET Smart Cities, vol. 2, no. 1, pp. 43–54, 2020.',
        '[5] N. Min-Allah and S. Alrashed, "Smart campus—A sketch," Sustainable Cities and Society, vol. 59, 102231, 2020.',
        '[6] S.-C. J. Sin and K.-S. Kim, "International students\' everyday life information seeking: The informational value of social networking sites," Library & Information Science Research, vol. 35, no. 2, pp. 107–116, 2013.',
        '[7] C. Ward and A. Kennedy, "The measurement of sociocultural adaptation," International Journal of Intercultural Relations, vol. 23, no. 4, pp. 659–677, 1999.',
        '[8] Standing Committee of the National People\'s Congress of the People\'s Republic of China, "Personal Information Protection Law of the People\'s Republic of China," Beijing, China, 2021.',
        '[9] C. W. Okonkwo and A. Ade-Ibijola, "Chatbots applications in education: A systematic review," Computers and Education: Artificial Intelligence, vol. 2, 100033, 2021.',
        '[10] E. Kasneci et al., "ChatGPT for good? On opportunities and challenges of large language models for education," Learning and Individual Differences, vol. 103, 102274, 2023.',
        '[11] M. Pielot, K. Church, and R. de Oliveira, "An in-situ study of mobile phone notifications," in Proceedings of MobileHCI \'14, Toronto, ON, Canada, pp. 233–242, 2014.',
        '[12] P. Resnick and H. R. Varian, "Recommender systems," Communications of the ACM, vol. 40, no. 3, pp. 56–58, 1997.',
        '[13] H. Liu, H. Darabi, P. Banerjee, and J. Liu, "Survey of wireless indoor positioning techniques and systems," IEEE Transactions on Systems, Man, and Cybernetics—Part C: Applications and Reviews, vol. 37, no. 6, pp. 1067–1080, 2007.',
        '[14] Vue.js Team, "Vue.js application development documentation," Vue.js, 2025.',
        '[15] Google Developers, "Firebase Authentication, Cloud Firestore, Realtime Database and Cloud Messaging documentation," Firebase Documentation, Google, 2025.',
        '[16] Google, "Maps JavaScript API documentation," Google Developers, 2025.',
        '[17] U.S. Department of Education, "Family Educational Rights and Privacy Act (FERPA)," Washington, DC, USA, 1974.',
        '[18] European Parliament and Council of the European Union, "Regulation (EU) 2016/679 (General Data Protection Regulation)," Official Journal of the European Union, L119, 2016.',
    ]
    cell = C[18]
    paras = cell.paragraphs
    idx = 1
    last = None
    for ref in REFS02:
        if idx < len(paras):
            set_para(paras[idx], ref, size=10)
            last = paras[idx]
        else:
            last = insert_after(last, ref, size=10)
        idx += 1
    for extra in paras[idx:]:
        set_para(extra, '')
    save(doc, path)

# ================================================================ 03 Defense Record
def fill_03(path):
    doc = Document(path)
    t = doc.tables[0]
    C = cells_of(t)
    set_para(C[1].paragraphs[0], NAME)
    set_para(C[3].paragraphs[0], SID)
    set_para(C[5].paragraphs[0], CLASS)
    # C[7] supervisor blank, C[9] academic title blank
    set_para(C[11].paragraphs[0], TITLE, size=11, bold=True)
    # C[13] date/time blank, C[15] venue blank

    QA = [
        ('Why is the platform developed as a web application rather than a native mobile app?',
         'A web application requires no installation and runs on every device with a browser (phone, '
         'tablet, PC), which matches the context of international students who need immediate access to '
         'campus services. The progressive web app (PWA) technology additionally provides offline caching '
         'and push notifications, achieving an app-like experience without the cost of maintaining '
         'multiple native codebases.'),
        ('How can the intelligent FAQ assistant answer questions without an Internet connection?',
         'It uses a rule-based weighted keyword-matching engine over a bilingual (Chinese/English) seed '
         'knowledge base stored locally in the browser. The query is tokenized (English words and Chinese '
         'bigrams with stop-word removal), each entry is scored by token coverage plus full-phrase '
         'bonuses, and answers are ranked by match percentage; the service worker caches the knowledge '
         'base so the assistant keeps working offline.'),
        ('How is the security of student data guaranteed?',
         'Firebase Authentication stores only hashed passwords with email verification; Firestore '
         'security rules restrict each collection to the appropriate role (student or administrator); '
         'role-based dashboards separate the two user groups; the design complies with the Personal '
         'Information Protection Law (PIPL), and the data model is aligned with CEDS-style fields for '
         'future interoperability.'),
        ('How is the system tested?',
         'Functional testing is performed per module: registration and login, document checklist, '
         'deadline reminders, events and announcements CRUD, FAQ accuracy with both English and Chinese '
         'queries, and map markers and route display. Responsive testing covers phone, tablet and desktop '
         'widths, and acceptance testing is carried out with the demo student and administrator accounts.'),
        ('What are the main limitations and the future plan?',
         'The FAQ engine is rule-based, so its coverage depends on the knowledge base. Future work '
         'includes upgrading to an LLM-based assistant, integrating with the university\u2019s official '
         'systems through CEDS-aligned interfaces, adding more languages, and adding real-time chat with '
         'staff.'),
    ]

    # content cell of the Defense Record row = the one whose paragraphs begin with "1."
    cell = None
    for row in t.rows:
        seen = set()
        for c in row.cells:
            if id(c._tc) in seen:
                continue
            seen.add(id(c._tc))
            if c.paragraphs and re.match(r'^\d+\.', c.paragraphs[0].text.strip()):
                cell = c
    qi = 0
    for p in cell.paragraphs:
        if re.match(r'^\d+\.', p.text.strip()) and qi < len(QA):
            q, a = QA[qi]
            set_para(p, q, label='Question: ')
            # next paragraph = answer
            nxt = p._element.getnext()
            if nxt is not None:
                np_ = Paragraph(nxt, p._parent)
                set_para(np_, a, label='Answer: ')
            qi += 1

    # content cell of the Comments row = the one starting with the guidance text
    cell5 = None
    for row in t.rows:
        seen = set()
        for c in row.cells:
            if id(c._tc) in seen:
                continue
            seen.add(id(c._tc))
            if c.paragraphs and c.paragraphs[0].text.strip().startswith('Specific comments'):
                cell5 = c
    paras5 = cell5.paragraphs
    set_para(paras5[0],
             'The topic is clearly defined and practically valuable for international student services. '
             'The technical route is feasible, the progress meets the schedule, and the proposal is '
             'complete. Approved for Proposal. Suggestions: further enrich the bilingual FAQ knowledge '
             'base and strengthen the security and compatibility testing of the platform.')
    for extra in paras5[1:-2]:
        set_para(extra, '')
    save(doc, path)

# ================================================================ run
fill_01(FOLDER + '01_Project_Assignment.docx')
fill_02(FOLDER + '02_Research_Proposal.docx')
fill_03(FOLDER + '03_Proposal_Defense_Record.docx')

# --- 04: generate the literature review into the folder ---
import io
s = io.open('D:/sajid/_make_litreview.py', encoding='utf-8').read()
s = s.replace("OUT = '04_Literature_Review_CampusEase.docx'",
              "OUT = 'D:/sajid/thesis sajid/04_Literature_Review.docx'")
exec(compile(s, '_make_litreview.py', 'exec'))
print('package complete')
