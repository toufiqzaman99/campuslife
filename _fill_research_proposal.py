# -*- coding: utf-8 -*-
"""Fill 02_Research_Proposal.docx with CampusEase content collected
from sajid proposal_CampusEase_web.docx + sajid Literature_Review_CampusEase_web.docx."""
import copy
from docx import Document
from docx.shared import Pt, RGBColor
from docx.oxml.ns import qn

SRC = 'D:/sajid/02_Research_Proposal.docx'
BLACK = RGBColor(0, 0, 0)

doc = Document(SRC)
t = doc.tables[0]

# ---------------------------------------------------------------- helpers
def style_run(run, size=10.5, bold=False):
    run.font.name = 'Times New Roman'
    run._element.rPr.rFonts.set(qn('w:eastAsia'), '宋体')
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = False
    run.font.color.rgb = BLACK

def set_para(p, text, size=10.5, bold=False, label=None):
    """Replace a paragraph's content; if label given, first run is bold label."""
    for r in list(p.runs):
        r._element.getparent().remove(r._element)
    if label:
        r0 = p.add_run(label)
        style_run(r0, size=size, bold=True)
        r1 = p.add_run(text)
        style_run(r1, size=size, bold=False)
    else:
        r = p.add_run(text)
        style_run(r, size=size, bold=bold)

def insert_after(p, text, size=10.5):
    """Insert a new paragraph after p, copying its formatting."""
    new_el = copy.deepcopy(p._element)
    p._element.addnext(new_el)
    from docx.text.paragraph import Paragraph
    np_ = Paragraph(new_el, p._parent)
    set_para(np_, text, size=size)
    return np_

def fill_cell(cell, items):
    """items = list of (text, dict) paragraphs; replaces guidance paragraphs
    and inserts extra ones while keeping the cell's heading paragraph."""
    paras = cell.paragraphs
    # first paragraph = heading, keep it
    idx = 1
    for text, opts in items:
        if idx < len(paras):
            set_para(paras[idx], text, **opts)
        else:
            insert_after(paras[-1], text, size=opts.get('size', 10.5))
        idx += 1
    # clear leftover guidance paragraphs
    for extra in paras[idx:]:
        set_para(extra, '')

# ---------------------------------------------------------------- header rows
set_para(t.rows[0].cells[1].paragraphs[0],
         'CampusEase: Design and Development of an Intelligent Campus Service Platform '
         'for International Students', size=11, bold=True)
set_para(t.rows[1].cells[1].paragraphs[0], 'Independent Project')
set_para(t.rows[1].cells[3].paragraphs[0], 'Development')
# supervisor left blank
set_para(t.rows[2].cells[1].paragraphs[0], 'SAJID Muhammad（萨吉德）')
set_para(t.rows[2].cells[5].paragraphs[0], '23计算机秋 1')

# ---------------------------------------------------------------- ROW3 background
fill_cell(t.rows[3].cells[0], [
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

# ---------------------------------------------------------------- ROW4 objectives
fill_cell(t.rows[4].cells[0], [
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

# ---------------------------------------------------------------- ROW5 methodology
fill_cell(t.rows[5].cells[0], [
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

# ---------------------------------------------------------------- ROW6 schedule
cell6 = t.rows[6].cells[0]
paras6 = cell6.paragraphs
set_para(paras6[1], 'The research will be completed within one academic year and carried out in the '
                    'following stages, consistent with the proposal schedule:')
set_para(paras6[3], 'Week 1 of Semester 7 – Week 7 of Semester 7')
set_para(paras6[5], 'Week 8 of Semester 7 – Week 18 of Semester 7')
set_para(paras6[7], 'Week 1 of Semester 8 – Week 7 of Semester 8')
for extra in paras6[8:]:
    set_para(extra, '')

# ---------------------------------------------------------------- ROW7 references
REFS = [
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
cell7 = t.rows[7].cells[0]
paras7 = cell7.paragraphs
set_para(paras7[1], REFS[0], size=10)
last = paras7[1]
for ref in REFS[1:]:
    last = insert_after(last, ref, size=10)
for extra in paras7[2:]:
    set_para(extra, '')

try:
    doc.save(SRC)
    print('saved:', SRC)
except PermissionError:
    doc.save('D:/sajid/02_Research_Proposal_filled.docx')
    print('LOCKED - saved as: D:/sajid/02_Research_Proposal_filled.docx')
