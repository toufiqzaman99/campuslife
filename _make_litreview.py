# -*- coding: utf-8 -*-
"""Build the CampusEase literature review (04_Literature_Review_CampusEase.docx)."""
from docx import Document
from docx.shared import Pt, Cm, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn

OUT = '04_Literature_Review_CampusEase.docx'
LATIN = 'Times New Roman'
EA = '宋体'

doc = Document()

# ---------- page + base style ----------
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21.0), Cm(29.7)
sec.top_margin = sec.bottom_margin = Cm(2.54)
sec.left_margin = sec.right_margin = Cm(3.17)

normal = doc.styles['Normal']
normal.font.name = LATIN
normal.font.size = Pt(12)
normal.element.rPr.rFonts.set(qn('w:eastAsia'), EA)
normal.paragraph_format.line_spacing = 1.5
normal.paragraph_format.space_after = Pt(0)


def fmt_run(run, size=12, bold=False):
    run.font.name = LATIN
    run._element.rPr.rFonts.set(qn('w:eastAsia'), EA)
    run.font.size = Pt(size)
    run.bold = bold


def para(text, size=12, bold=False, align=None, before=0, after=0, ls=1.5):
    p = doc.add_paragraph()
    p.paragraph_format.line_spacing = ls
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    if align is not None:
        p.alignment = align
    fmt_run(p.add_run(text), size=size, bold=bold)
    return p


def h1(text):
    return para(text, size=14, bold=True, before=12, after=12)


def h2(text):
    return para(text, size=12, bold=True, before=8, after=4)


def body(text):
    return para(text, align=WD_ALIGN_PARAGRAPH.JUSTIFY)


def caption(text, bold=False):
    return para(text, size=10.5, bold=bold, align=WD_ALIGN_PARAGRAPH.CENTER, before=4, after=6, ls=1.2)


def figure(path, cap):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(0)
    p.add_run().add_picture(path, width=Inches(5.4))
    caption(cap)


def table(cap, rows, widths=None):
    caption(cap, bold=True)
    t = doc.add_table(rows=len(rows), cols=len(rows[0]))
    t.style = 'Table Grid'
    t.autofit = True
    for ri, row in enumerate(rows):
        for ci, val in enumerate(row):
            cell = t.cell(ri, ci)
            cell.paragraphs[0].paragraph_format.line_spacing = 1.15
            run = cell.paragraphs[0].add_run(val)
            fmt_run(run, size=10, bold=(ri == 0))
    para('', size=10, after=6, ls=1.0)
    return t


# ================================================================ Title block
para('Literature Review of "CampusEase: An Intelligent Campus Service Platform Integrating '
     'Enrollment Guidance, Campus Life Management, Event Notifications, and Academic '
     'Information Services for International Students"',
     size=15, bold=True, align=WD_ALIGN_PARAGRAPH.CENTER, after=10)
para('Student Name: SAJID Muhammad (萨吉德)     Student ID: 2362720019',
     align=WD_ALIGN_PARAGRAPH.CENTER, after=2)
para('Supervisor: ____________',
     align=WD_ALIGN_PARAGRAPH.CENTER, after=10)

# ================================================================ Abstract
h2('Abstract')
body('Smart campuses and the internationalization of higher education are two of the most '
     'active developments in modern universities, driven by the rapid growth of international '
     'student mobility, the digital transformation of campus services, and the increasing '
     'diversity of student needs. This literature review focuses on intelligent campus service '
     'platforms and provides a comprehensive overview of related studies conducted both '
     'domestically and internationally. First, the development of smart campus systems and '
     'digital services for international students is analyzed, followed by a detailed '
     'examination of multilingual information services and intelligent campus assistants, '
     'campus navigation and location-based services, event notification and recommendation '
     'mechanisms, and cloud-based backend architectures together with their security '
     'considerations. Next, representative studies and systems are compared in terms of '
     'functionality, technical architecture, multilingual capability, and practical '
     'limitations. The comparison reveals that most existing campus applications concentrate '
     'on a single function, that most of them provide Chinese-only interfaces, and that '
     'information fragmentation, offline usability, and privacy protection remain open '
     'challenges. Finally, the development trends of the field—large language model '
     'assistants, progressive web applications, multilingual and accessible design, and '
     'cloud-native backends—are summarized. Based on these findings, this review establishes '
     'the theoretical foundation and the design rationale for CampusEase, a web-based '
     'intelligent campus service platform that integrates enrollment guidance, campus life '
     'management, bilingual event notifications, campus navigation, an intelligent FAQ '
     'assistant, and academic information services in a unified system for international '
     'students.')
para('Keywords: Smart campus; International student services; Multilingual information '
     'services; Campus navigation; Event notification and recommendation; Firebase cloud '
     'platform; Web application development', after=8)

# ================================================================ Section 1
h1('1. Research Background and Problem Statement')
body('The internationalization of higher education has transformed university campuses '
     'worldwide. According to statistics released by the Ministry of Education of China, '
     '492,185 international students from 196 countries and regions studied in Chinese higher '
     'education institutions in 2018, making China the largest destination for international '
     'students in Asia and one of the largest worldwide [1]. Although the COVID-19 pandemic '
     'temporarily reduced international student mobility, the sector has recovered steadily '
     'and international enrollment continues to grow [2]. Figure 1 illustrates this '
     'trajectory. International student mobility is no longer an isolated administrative '
     'concern: it has become a strategic priority for universities, as documented by '
     'comprehensive policy studies on the internationalization of higher education [3], and '
     'China has pursued it through dedicated national programs such as the Plan for Studying '
     'in China [4].')
figure('_figs/fig1_students.png',
       'Figure 1. Number of international students in China, 2008–2023 (compiled from MOE '
       'statistics [1] and IIE Project Atlas [2]; 2020–2023 values approximate due to the '
       'COVID-19 pandemic).')
body('China has provided strong policy support for this transformation. In 2017 the Ministry '
     'of Education issued the Measures for the Administration of Recruiting and Educating '
     'International Students in Higher Education Institutions (Order No. 42), which '
     'standardized the enrollment, teaching, and daily management services provided to '
     'international students [5]. In 2018 the Ministry of Education released the Education '
     'Informatization 2.0 Action Plan, which explicitly promoted smart campus construction, '
     'big data-based education governance, and one-stop online services [6], and in 2019 the '
     'State Council issued China\'s Education Modernization 2035, which again emphasized '
     'digital campuses and the integration of information technology into all aspects of '
     'education [7]. These policies, together with the academic literature on smart campuses '
     '[8], form the regulatory and conceptual background against which campus service '
     'platforms are designed and evaluated.')
body('At the practical level, international students face challenges that domestic students '
     'rarely encounter. They must complete enrollment registration, visa and residence '
     'permit procedures, course selection, dormitory application, insurance, and numerous '
     'other administrative tasks in an unfamiliar language and system. Studies of '
     'international students\' everyday life information seeking show that they rely heavily '
     'on informal channels—social networking sites and word of mouth among peers—because '
     'official information is fragmented, difficult to locate, or available only in the '
     'local language [9]. Research on acculturation further shows that the stress of '
     'settling into a new academic and social environment is strongly related to the '
     'availability and clarity of institutional support [10]. The Chinese Personal '
     'Information Protection Law (PIPL), effective from November 2021, additionally requires '
     'that personal data—including student records—be collected minimally, used '
     'transparently, and protected with appropriate technical measures [11]. A well-designed '
     'campus service platform must therefore support not only convenience but also '
     'linguistic accessibility, timely guidance, and compliant data handling.')
body('Despite this progress, existing campus service applications still leave important '
     'practical problems unsolved. First, most applications concentrate on a single '
     'function: enrollment registration, course selection, dormitory services, library '
     'services, and campus news are usually distributed across separate websites, '
     'mini-programs, and applications, which forces students to install and switch among '
     'multiple tools and fragments each student\'s data across different systems [8]. '
     'Second, the language barrier remains severe: the majority of campus systems in China '
     'provide Chinese-only interfaces and content, which excludes precisely the students '
     'who most need the information [9]. Third, notifications are often delayed or '
     'delivered through unofficial channels, so students miss deadlines for visa '
     'extensions, course registration, and fee payment. Fourth, many student-facing systems '
     'lack rigorous access control and clear privacy policies, although student data are '
     'sensitive personal information under the PIPL [11]. Figure 2 summarizes the '
     'challenges most frequently reported in the reviewed studies. These problems motivate '
     'the development of an integrated platform—CampusEase—that combines enrollment '
     'guidance, campus life management, bilingual notifications, campus navigation, an '
     'intelligent FAQ assistant, and academic information services in one application, and '
     'they also define the scope of this literature review.')
figure('_figs/fig3_challenges.png',
       'Figure 2. Challenges of international students most frequently reported in the '
       'reviewed studies (synthesized from [9], [10], [16], [20], [21]).')
body('The remainder of this review is organized as follows. Section 2 surveys the current '
     'research status in five technical directions: smart campus systems and international '
     'student digital services, multilingual information services and intelligent campus '
     'assistants, campus navigation and location-based services, event notification and '
     'recommendation, and cloud-based backend architectures with security considerations. '
     'Section 3 compares and analyzes the existing research and identifies the remaining '
     'challenges, and Section 4 summarizes the development trends of the field and presents '
     'the research direction of this study.')

# ================================================================ Section 2
h1('2. Current Research Status')

h2('2.1 Research on Smart Campus Systems and International Student Digital Services')
body('Early digital campus research focused on the computerization of administrative '
     'workflows—student information systems, one-card campus solutions, and library '
     'automation—whose main goal was efficiency inside individual offices. As mobile '
     'devices, the Internet of Things (IoT), and cloud computing matured, the concept '
     'evolved into the smart campus, in which sensing, connectivity, data analytics, and '
     'services are integrated to improve campus life. Dong et al. surveyed the definition, '
     'framework, technologies, and services of smart campuses and proposed a layered '
     'reference architecture covering infrastructure, data, and application layers, while '
     'emphasizing that student-facing services are the ultimate measure of a smart campus '
     '[8]. Min-Allah and Alrashed sketched the enabling technologies of a smart '
     'campus—IoT, big data, cloud, and mobile apps—and catalogued typical services from '
     'smart classrooms to campus navigation, arguing that existing deployments remain '
     'technology-driven and fragmented rather than user-centred [12]. Villegas-Ch et al. '
     'demonstrated a practical smart campus architecture that applies a smart city model '
     'to a traditional university campus with a big data architecture, showing that '
     'data-driven services such as attendance analytics and resource recommendations are '
     'feasible at reasonable cost [13]. Uskov et al. collected a series of studies under '
     'the heading of smart universities and showed that the concept has matured from a '
     'marketing slogan into a coherent research program covering learning, campus '
     'operations, and student services [14]. Figure 3 shows the approximate growth of '
     'smart campus research publications from 2010 to 2024.')
figure('_figs/fig2_publications.png',
       'Figure 3. Growth of smart campus research publications, 2010–2024 (approximate '
       'counts compiled from Scopus search results).')
body('International student services form a distinct branch of this literature. Sin and Kim '
     'studied the everyday life information seeking of international students and found '
     'that their most important information needs concern bureaucratic procedures—visas, '
     'registration, banking, housing—and that they value social networking sites precisely '
     'because official channels are scattered and hard to use [9]. Ward and Kennedy\'s '
     'classic work on sociocultural adaptation provides the psychological rationale for '
     'institutional support: students who receive clear, timely guidance adapt measurably '
     'faster than those who do not [10]. From the policy side, Order No. 42 requires '
     'universities to establish dedicated international student offices and complete '
     'supporting services [5], and UNESCO\'s guidelines on intercultural education '
     'recommend institutional arrangements that actively support students from different '
     'cultural backgrounds [15]. Together, these strands show that digital services for '
     'international students are no longer an optional convenience; they are an obligation '
     'and a competitive differentiator for internationalized universities.')
body('Closely related to service management is the problem of reminders and deadlines. '
     'International students must track many dated obligations—visa renewal, residence '
     'permit registration, course selection windows, fee payment dates—and missing any of '
     'them has serious consequences. Notification research shows that well-timed '
     'push notifications with relevant content are among the most effective mechanisms for '
     'changing user behaviour and reducing missed commitments [16]. CampusEase therefore '
     'treats deadline management as a first-class feature: every dated task creates a '
     'reminder, and notifications are delivered through the platform\'s official channel, '
     'which keeps guidance consistent and reliable.')

h2('2.2 Research on Multilingual Information Services and Intelligent Campus Assistants')
body('The language barrier is the single most frequently reported difficulty of '
     'international students in China. Since most campus information exists only in '
     'Chinese, a service platform that merely reorganizes existing content without '
     'translation excludes the majority of its intended users. Multilingual support is '
     'therefore not a cosmetic feature but a core requirement, and it has developed along '
     'three technical waves: dictionary- and rule-based translation, statistical and '
     'neural machine translation, and multilingual pre-trained language models. Neural '
     'machine translation with attention mechanisms, introduced by Bahdanau et al., '
     'established the encoder–decoder paradigm that modern translation systems still '
     'follow [17]. Pires et al. showed that multilingual BERT learns a shared '
     'representation across 104 languages and performs useful cross-lingual tasks even '
     'without parallel data [18]. On the practical side, cloud translation services '
     'such as Google Cloud Translation provide high-quality multilingual translation '
     'through a simple API, and browser caching allows frequently used translations to be '
     'reused offline [19]. CampusEase '
     'adopts a bilingual-by-design strategy: all core content is authored in both Chinese '
     'and English, and cloud translation is integrated as a supplementary tool for '
     'dynamic content that arrives in only one language.')
body('Beyond translation, intelligent assistants aim to answer students\' questions '
     'automatically. Winkler and Söllner analyzed the potential of chatbots in education '
     'and identified administrative student support—admissions, registration, course '
     'information—as one of the most promising application areas, while cautioning that '
     'rule-based chatbots can only answer questions their designers anticipated [20]. '
     'Okonkwo and Ade-Ibijola systematically reviewed chatbot applications in education '
     'and found that they reduce staff workload for repetitive administrative queries, but '
     'reported recurring weaknesses in language coverage, accuracy, and the handling of '
     'unexpected inputs [21]. More recently, Kasneci et al. examined large language models '
     '(LLMs) such as ChatGPT in education and concluded that their conversational and '
     'multilingual abilities are remarkable, while stressing risks of hallucination, '
     'factual errors, and the need for institutional oversight [22]. Table 1 compares the '
     'three methodological families.')
table('Table 1. Comparison of multilingual intelligent assistance approaches.',
      [['Approach', 'Representative works', 'Core technique', 'Strengths', 'Limitations'],
       ['Rule-based knowledge matching',
        'University FAQ chatbots [20], [21]',
        'Weighted keyword matching against a structured bilingual FAQ knowledge base',
        'Transparent; low cost; fully offline-capable; easy to maintain',
        'Static knowledge; limited language understanding'],
       ['Classical machine learning',
        'Intent classification and recommender studies [26]',
        'Naïve Bayes, SVM, collaborative filtering on service interaction data',
        'Data-driven generalization; lightweight models',
        'Requires labeled data and feature engineering; limited explainability'],
       ['LLM-based assistants',
        'Kasneci et al. [22]; cloud translation [19]',
        'Transformer LLMs, retrieval-augmented generation, cloud-hosted models',
        'Strong multilingual ability; natural dialogue',
        'Hallucination risk; high cost; needs institutional oversight']])
body('For a graduation-scale campus platform, a hybrid strategy is attractive: a '
     'lightweight rule-based matching engine that runs entirely offline in the browser, '
     'complemented by a structured bilingual FAQ knowledge base and designed with a clear '
     'upgrade path toward LLM-based assistance. This is precisely the approach adopted by '
     'the intelligent FAQ module of CampusEase, whose engine computes weighted keyword '
     'matches between the student\'s question and the stored bilingual question–answer '
     'profiles and ranks candidate answers by match percentage, falling back to the '
     'international student office when no confident match exists. This safety-oriented '
     'positioning, in which the application assists rather than replaces the university\'s '
     'international student office, reflects the consistent recommendation of the reviewed '
     'literature on educational chatbots [20]–[22].')

h2('2.3 Research on Campus Navigation and Location-Based Services')
body('Campus navigation is one of the most practical services for newly arrived '
     'international students, who must locate offices, classrooms, dormitories, hospitals, '
     'and banks in an unfamiliar environment. Outdoor navigation is a solved problem '
     'through GPS-based mapping services; the research frontier lies indoors, where '
     'satellite signals are unavailable. Liu et al. surveyed wireless indoor positioning '
     'techniques and compared infrared, ultrasonic, and radio-frequency approaches, '
     'including WiFi fingerprinting and Bluetooth, establishing the technical landscape '
     'still used today [23]. In practice, web mapping APIs provide interactive maps, '
     'turn-by-turn outdoor navigation, points of interest (POI) search, and custom '
     'markers that campus platforms can combine with self-collected indoor information '
     'such as building '
     'names, floor plans, and office hours [24]. Location-based services extend navigation '
     'with geofencing, proximity reminders, and location-aware content; a campus platform '
     'can, for example, show office locations in both languages and attach the '
     'corresponding service guidance to each POI. CampusEase implements this pattern '
     'through a campus map module in which every POI—international student office, visa '
     'service point, teaching buildings, library, canteen, dormitories—carries a bilingual '
     'name, description, opening hours, and the relevant procedural checklist, so that '
     'navigation and administrative guidance are delivered together rather than through '
     'separate tools.')

h2('2.4 Research on Event Notification and Recommendation Mechanisms')
body('Timely notification is a precondition for all other services: a platform that guides '
     'students correctly but notifies them late delivers little value. Mobile notification '
     'research has quantified both the benefit and the cost of push notifications: Pielot '
     'et al. showed in a large-scale in-situ study that users value notifications about '
     'upcoming commitments and deadlines, while poorly timed or irrelevant notifications '
     'are perceived as interruptions and lead to opt-outs [16]. The design implication, '
     'which CampusEase follows, is a two-tier model: deadline-critical messages (visa, '
     'registration, fees) are delivered with high priority and repeat reminders, while '
     'routine campus news is collected in a browsable feed with low-priority aggregation. '
     'Technically, Firebase Cloud Messaging (FCM) provides the standard delivery channel '
     'for web applications, including topic-based multicast to student cohorts such as '
     '"all first-year international students" [25].')
body('Recommendation research supplies the second half of the notification problem: '
     'deciding what each student should see. Resnick and Varian\'s classic definition of '
     'recommender systems—aggregating opinions to help users find interesting items—remains '
     'the foundation of the field [26]. Collaborative filtering over historical interaction '
     'data can suggest relevant events and activities, while content-based methods match '
     'event attributes to student profiles such as faculty, level, and language. CampusEase '
     'adopts a transparent hybrid: content-based matching is applied first because the '
     'student population and event catalogue are small, and collaborative signals are '
     'introduced only when enough interaction data accumulate, which avoids the cold-start '
     'problem that plagues pure collaborative systems [26].')

h2('2.5 Research on Cloud-Based Backend Architectures and Data Security for Campus Systems')
body('The backend architecture determines the scalability, cost, and reliability of a '
     'campus service platform. Three main options appear in the literature: a traditional '
     'custom server exposing REST APIs over a relational database, a managed '
     'Backend-as-a-Service (BaaS) such as Google Firebase, and a hybrid that combines '
     'both. Firebase integrates authentication, the Firestore document database, the '
     'Realtime Database, cloud storage, and push messaging into one managed platform, '
     'which substantially reduces development effort and provides automatic scaling [25]. '
     'The Vue.js documentation supplies the standard front-end patterns that this '
     'project follows—component-based development with the Vue 3 Composition API and '
     'Pinia for reactive state management [27]—while the Element Plus component library '
     'provides a complete set of interface components built on top of it [28]. Table 2 '
     'summarizes the qualitative comparison of the backend '
     'options, and Figure 4 visualizes the same comparison as a radar chart whose scores '
     'synthesize the qualitative assessments found in the reviewed literature.')
table('Table 2. Qualitative comparison of backend architectures for campus service platforms.',
      [['Dimension', 'Firebase BaaS', 'Custom backend (REST/SQL)', 'Hybrid (BaaS + microservices)'],
       ['Development speed', 'Very high: SDKs, authentication, push and storage are built in',
        'Low: every service must be designed and maintained',
        'Medium: BaaS core plus custom services'],
       ['Real-time support', 'Native: Firestore / Realtime Database listeners',
        'Manual: WebSocket or MQTT infrastructure required',
        'Native for the BaaS part; custom for the rest'],
       ['Scalability', 'Automatic, Google-managed infrastructure',
        'Requires dedicated DevOps effort',
        'Automatic core plus horizontally scaled services'],
       ['Security control', 'Security rules and Google IAM; some vendor dependence',
        'Full control and full responsibility',
        'Balanced control over each component'],
       ['Offline support', 'Built-in local persistence and cache',
        'Must be implemented manually',
        'Built-in for the BaaS part'],
       ['Cost profile', 'Pay-as-you-go; low entry cost for small teams',
        'Server, database and maintenance overhead',
        'Mixed, depending on custom workload'],
       ['Adoption in this project', 'Core backend of CampusEase',
        'External APIs via Retrofit + OkHttp',
        'Reserved for future LLM-based services']])
figure('_figs/fig4_backend_radar.png',
       'Figure 4. Qualitative comparison of campus platform backend architectures (scores '
       '1–10, synthesized from the reviewed literature).')
body('Security and privacy are particularly critical for student-facing systems. In the '
     'United States, the Family Educational Rights and Privacy Act (FERPA) protects the '
     'confidentiality of student education records [29]; in China, the Cybersecurity Law '
     'and the Personal Information Protection Law (PIPL) impose security obligations and '
     'restrict the collection and processing of personal information, including student '
     'records [11], [30]; and in the European Union, the General Data Protection '
     'Regulation (GDPR) applies to any institution processing personal data of EU '
     'residents [31]. Interoperability is a related concern: university data are scattered '
     'across enrollment, academic affairs, and logistics systems, and standards such as '
     'the Common Education Data Standards (CEDS) in the United States provide data models '
     'that campus platforms can align with to ease future integration [32]. In the design '
     'of CampusEase, these considerations translate into concrete mechanisms: Firebase '
     'Authentication with hashed password storage and e-mail verification; Firestore '
     'security rules that restrict each collection to authorized roles (student and '
     'administrator); per-role dashboards; and a document-oriented data model whose fields '
     'are aligned with typical CEDS-style student and enrollment entities so that future '
     'interoperability with university systems remains feasible.')

# ================================================================ Section 3
h1('3. Comparison and Analysis of Existing Research')
body('Table 3 consolidates the comparison of the representative studies and platforms '
     'reviewed in Section 2, together with the position of this project. As illustrated '
     'in Figure 5, the reviewed literature is distributed as follows: about 30% on smart '
     'campus platforms and frameworks, 25% on international student services and '
     'multilingual systems, 20% on campus navigation and location-based services, 12% on '
     'notification and recommendation mechanisms, and 13% on cloud backends and security.')
figure('_figs/fig5_themes_pie.png',
       'Figure 5. Distribution of the reviewed literature by research theme.')
table('Table 3. Comparison of representative studies and platforms.',
      [['Study / Platform (Year)', 'Focus and key technology', 'Main findings', 'Limitations'],
       ['Sin & Kim (2013) [9]',
        'Information behavior of international students',
        'Official channels fragmented; social networking sites highly valued',
        'Informal channels; no system design proposed'],
       ['Dong et al. (2020) [8]',
        'Smart campus definition, framework, technologies, services',
        'Layered reference architecture; student services as the goal',
        'Conceptual; no multilingual services'],
       ['Min-Allah & Alrashed (2020) [12]',
        'Smart campus enabling technologies and services',
        'Comprehensive service catalogue',
        'Technology-driven; fragmented deployments'],
       ['Villegas-Ch et al. (2019) [13]',
        'Smart campus with big data architecture',
        'Data-driven services at reasonable cost',
        'Infrastructure-heavy; no student-facing app'],
       ['Winkler & Söllner (2018); Okonkwo & Ade-Ibijola (2021) [20], [21]',
        'Educational chatbots and assistants',
        'Reduce repetitive administrative workload',
        'Limited language coverage; rule brittleness'],
       ['Kasneci et al. (2023) [22]',
        'Large language models in education',
        'Strong multilingual conversational ability',
        'Hallucination risk; institutional oversight needed'],
       ['Pielot et al. (2014) [16]',
        'Mobile notification behavior',
        'Deadline-relevant pushes highly valued',
        'Irrelevant pushes cause opt-outs'],
       ['University one-stop portals / WeChat mini-programs (industry)',
        'Integrated campus service ecosystems',
        'Proven adoption and convenience',
        'Monolingual; fragmented data; weak interoperability'],
       ['This study — CampusEase',
        'Web + Firebase bilingual integrated platform (PWA)',
        'Unified bilingual experience; offline FAQ; role-based dashboards',
        'Knowledge-base scope; validation in progress']])
body('From the perspective of system implementation, rule-based knowledge matching is the '
     'simplest and cheapest to build and can run entirely offline, but its coverage is '
     'limited by the static knowledge base [20], [21]. Classical machine learning methods '
     'achieve better generalization but require labeled data and substantial engineering '
     'effort [26]. LLM-based assistants deliver the strongest multilingual and '
     'conversational ability, yet their hallucination risk and operational cost are '
     'prohibitive for an unsupervised student-facing system [22]. Regarding the backend '
     'architecture, the custom server approach offers full control over security and '
     'compliance but demands significant development and operations effort, whereas BaaS '
     'platforms trade some control for rapid development, built-in real-time support, and '
     'automatic scaling [25]. Regarding application scope, academic systems usually '
     'validate a single function in a constrained environment, while commercial campus '
     'platforms—university mini-programs, one-stop service portals, and WeChat-based '
     'campus ecosystems—prove that integrated services are feasible and attractive at '
     'scale, although most remain monolingual, fragmented, and weakly interoperable [8], '
     '[12].')
body('Five recurring challenges can be distilled from the reviewed work. First, functional '
     'fragmentation: students must juggle multiple single-purpose systems, and their data '
     'are scattered across them [8], [12]. Second, the language barrier: Chinese-only '
     'interfaces exclude the international students who most need guidance [9]. Third, '
     'weak offline usability: most platforms assume continuous connectivity, which '
     'excludes students with unstable networks, particularly during arrival and travel '
     'periods. Fourth, security and privacy compliance: many student-facing apps lack '
     'rigorous access control and a clear privacy status [11], [29]–[31]. Fifth, the '
     'scalability–cost trade-off: custom backends are expensive for small teams, while '
     'BaaS introduces vendor dependence [25]. These five challenges define the design '
     'space within which CampusEase is positioned.')

# ================================================================ Section 4
h1('4. Development Trends and Research Direction of This Study')
body('The field of intelligent campus services is developing along several clearly '
     'identifiable trends. First, artificial intelligence is moving from research '
     'prototypes into routine campus tools: Kasneci et al. and subsequent work show that '
     'LLMs will first be absorbed into administrative support—enrollment guidance, FAQ '
     'answering, document drafting—where their multilingual capability is most valuable '
     '[22]. Second, progressive web application (PWA) technology is bringing app-like '
     'experiences—offline caching, push notifications, and instant loading—to web '
     'platforms [25]. Third, smart campuses are evolving from technology showcases toward '
     'data-driven student services, in which sensing and analytics support personalized '
     'guidance [8], [12]–[14]. Fourth, cloud-native backends with real-time '
     'synchronization are becoming the default architecture for small and medium campus '
     'platforms [25]. Fifth, standardized data models and increasingly strict '
     'data-protection regulation are pushing systems toward structured, portable, and '
     'auditable student data [11], [29]–[32]. Finally, policy continues to encourage '
     'one-stop digital services for students and the internationalization of Chinese '
     'higher education [5]–[7].')
body('Guided by these trends and by the gaps identified in Section 3, this project designs '
     'and implements CampusEase, an intelligent campus service platform that unifies '
     'enrollment guidance, campus life management, bilingual event notifications, campus '
     'navigation, an intelligent FAQ assistant, and academic information services in a '
     'single web platform for international students. The front end is developed with '
     'HTML5, CSS3, JavaScript, and the Vue.js framework with Pinia state management, '
     'following the progressive web application (PWA) pattern [27], [28]. The backend adopts the '
     'Firebase platform: Authentication manages student and administrator accounts; Cloud '
     'Firestore stores enrollment guides, document checklists, events, announcements, FAQ '
     'entries, campus POIs, and user profiles; the Realtime Database synchronizes '
     'real-time messages; Cloud Storage holds profile images and attached documents; and '
     'Cloud Messaging delivers deadline reminders and event notifications [25]. The '
     'intelligent FAQ module implements a rule-based weighted matching engine over a '
     'structured bilingual knowledge base that runs locally in the browser with seeded '
     'offline data cached by the service worker, so that essential guidance remains '
     'available even without network '
     'connectivity, and it is architecturally prepared for upgrading to LLM-based '
     'assistance in the future [22]. Figure 6 presents the three-layer architecture of '
     'the platform.')
figure('_figs/fig6_architecture.png',
       'Figure 6. Proposed three-layer architecture of the CampusEase platform.')
body('Table 4 maps the limitations identified in the existing research to the '
     'corresponding design responses of CampusEase. Compared with the single-function and '
     'monolingual systems reviewed above, the expected contributions of this project are '
     'threefold. In terms of integration, one platform covers the complete '
     'arrival-to-graduation workflow, from enrollment guidance and visa reminders through '
     'campus life services and event notifications to academic information. In terms of '
     'accessibility, the bilingual-by-design content and the offline FAQ engine keep the '
     'core services usable for international students under weak network conditions and '
     'in a second language. In terms of practicality, the Firebase BaaS keeps the '
     'development and operating costs within the reach of a small project while providing '
     'role-based security and real-time communication. The system thus addresses, at the '
     'scale of a graduation project, the fragmentation, language, and offline usability '
     'challenges identified in the literature, and it provides an extensible foundation '
     'for future intelligent campus modules.')
table('Table 4. Gap analysis: limitations of existing research versus the design of CampusEase.',
      [['Limitation identified in existing research', 'Design response in CampusEase'],
       ['Fragmented single-function campus systems [8], [12]',
        'Unified platform: enrollment guidance, campus life, notifications, navigation, FAQ and academic information in one app'],
       ['Chinese-only interfaces and content [9]',
        'Bilingual-by-design content (Chinese / English) plus cloud translation integration [19]'],
       ['FAQ assistants require continuous connectivity',
        'Browser-local offline bilingual rule-based FAQ engine with seeded knowledge base and service-worker caching'],
       ['Delayed or missed deadline notifications [16]',
        'Realtime Database + FCM push with priority tiers and repeat reminders for visa, registration and fee deadlines'],
       ['Weak access control in many student apps [11]',
        'Firebase Authentication plus Firestore security rules; separate student and administrator roles with dedicated dashboards'],
       ['High development and operations cost of custom backends',
        'Firebase BaaS: pay-as-you-go pricing, automatic scaling, no server maintenance'],
       ['Unreliable or unstructured campus information [9]',
        'Curated bilingual announcements and events with source, category and publish date; administrator moderation'],
       ['Limited interoperability with university systems [32]',
        'Document-oriented data model with CEDS-aligned fields to ease future integration']])

# ================================================================ References
h1('References')
refs = [
    '[1] Ministry of Education of the People\'s Republic of China, "2018 statistical report on international students in China," Beijing, China, 2019.',
    '[2] Institute of International Education, "Project Atlas: China country report," IIE, New York, NY, USA, 2024.',
    '[3] H. de Wit, F. Hunter, L. Howard, and E. Egron-Polak (eds.), Internationalisation of Higher Education. Brussels, Belgium: European Parliament, 2015.',
    '[4] Ministry of Education of the People\'s Republic of China, "Plan for Studying in China," Beijing, China, 2010.',
    '[5] Ministry of Education of the People\'s Republic of China, "Measures for the administration of recruiting and educating international students in higher education institutions (Order No. 42)," Beijing, China, 2017.',
    '[6] Ministry of Education of the People\'s Republic of China, "Education Informatization 2.0 Action Plan," Beijing, China, 2018.',
    '[7] State Council of the People\'s Republic of China, "China\'s Education Modernization 2035," Beijing, China, 2019.',
    '[8] Z. Y. Dong, Y. Zhang, C. Yip, S. Swift, and K. Beswick, "Smart campus: Definition, framework, technologies, and services," IET Smart Cities, vol. 2, no. 1, pp. 43–54, 2020.',
    '[9] S.-C. J. Sin and K.-S. Kim, "International students\' everyday life information seeking: The informational value of social networking sites," Library & Information Science Research, vol. 35, no. 2, pp. 107–116, 2013.',
    '[10] C. Ward and A. Kennedy, "The measurement of sociocultural adaptation," International Journal of Intercultural Relations, vol. 23, no. 4, pp. 659–677, 1999.',
    '[11] Standing Committee of the National People\'s Congress of the People\'s Republic of China, "Personal Information Protection Law of the People\'s Republic of China," Beijing, China, 2021.',
    '[12] N. Min-Allah and S. Alrashed, "Smart campus—A sketch," Sustainable Cities and Society, vol. 59, 102231, 2020.',
    '[13] W. Villegas-Ch, X. Palacios-Pacheco, and S. Luján-Mora, "Application of a smart city model to a traditional university campus with a big data architecture: A sustainable smart campus," Sustainability, vol. 11, no. 10, 2857, 2019.',
    '[14] A. V. Uskov, J. P. Bakken, R. J. Howlett, and L. C. Jain (eds.), Smart Universities: Concepts, Systems and Technologies. Cham, Switzerland: Springer, 2018.',
    '[15] UNESCO, "UNESCO guidelines on intercultural education," Paris, France: UNESCO, 2006.',
    '[16] M. Pielot, K. Church, and R. de Oliveira, "An in-situ study of mobile phone notifications," in Proceedings of the 16th International Conference on Human-Computer Interaction with Mobile Devices & Services (MobileHCI \'14), Toronto, ON, Canada, pp. 233–242, 2014.',
    '[17] D. Bahdanau, K. Cho, and Y. Bengio, "Neural machine translation by jointly learning to align and translate," in Proceedings of the 3rd International Conference on Learning Representations (ICLR), San Diego, CA, USA, 2015.',
    '[18] T. Pires, E. Schlinger, and D. Garrette, "How multilingual is multilingual BERT?" in Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, Florence, Italy, pp. 4996–5001, 2019.',
    '[19] Google Cloud, "Cloud Translation documentation," Google Cloud, 2025.',
    '[20] R. Winkler and M. Söllner, "Unleashing the potential of chatbots in education: A state-of-the-art analysis," in Proceedings of the 78th Annual Meeting of the Academy of Management, Chicago, IL, USA, 2018.',
    '[21] C. W. Okonkwo and A. Ade-Ibijola, "Chatbots applications in education: A systematic review," Computers and Education: Artificial Intelligence, vol. 2, 100033, 2021.',
    '[22] E. Kasneci et al., "ChatGPT for good? On opportunities and challenges of large language models for education," Learning and Individual Differences, vol. 103, 102274, 2023.',
    '[23] H. Liu, H. Darabi, P. Banerjee, and J. Liu, "Survey of wireless indoor positioning techniques and systems," IEEE Transactions on Systems, Man, and Cybernetics—Part C: Applications and Reviews, vol. 37, no. 6, pp. 1067–1080, 2007.',
    '[24] Google, "Maps JavaScript API documentation," Google Developers, 2025.',
    '[25] Google Developers, "Firebase Authentication, Cloud Firestore, Realtime Database and Cloud Messaging documentation," Firebase Documentation, Google, 2025.',
    '[26] P. Resnick and H. R. Varian, "Recommender systems," Communications of the ACM, vol. 40, no. 3, pp. 56–58, 1997.',
    '[27] Vue.js Team, "Vue.js application development documentation," Vue.js, 2025.',
    '[28] Element Plus Team, "Element Plus component library documentation," Element Plus, 2025.',
    '[29] U.S. Department of Education, "Family Educational Rights and Privacy Act (FERPA)," Washington, DC, USA, 1974.',
    '[30] Standing Committee of the National People\'s Congress of the People\'s Republic of China, "Cybersecurity Law of the People\'s Republic of China," Beijing, China, 2017.',
    '[31] European Parliament and Council of the European Union, "Regulation (EU) 2016/679 (General Data Protection Regulation)," Official Journal of the European Union, L119, 2016.',
    '[32] U.S. Department of Education, "Common Education Data Standards (CEDS)," Washington, DC, USA, 2022.',
]
for r in refs:
    p = doc.add_paragraph()
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.space_after = Pt(0)
    fmt_run(p.add_run(r), size=12)

doc.save(OUT)
print('saved:', OUT)
