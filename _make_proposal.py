# -*- coding: utf-8 -*-
"""Create the CampusEase proposal (任务书) by editing a copy of proposal.docx."""
import shutil
from docx import Document

SRC = 'proposal.docx'
DST = 'proposal_CampusEase.docx'
shutil.copy2(SRC, DST)

TITLE_EN = ('CampusEase: An Intelligent Campus Service Platform Integrating Enrollment Guidance, '
            'Campus Life Management, Event Notifications, and Academic Information Services '
            'for International Students')
TITLE_CN = (' 智能校园服务平台——面向国际学生、集成入学指导、校园生活管理、活动通知与'
            '学业信息服务的Web校园服务系统')

REPL = {
    # --- title cell ---
    'Doctor View: An Intelligent Mobile Healthcare Platform for Doctor Appointment Management, Disease Analysis, Online Consultation, and Healthcare Information Services': TITLE_EN,
    '智能医疗服务平台——面向医生预约管理、疾病分析、在线问诊与健康信息服务的移动医疗系统': TITLE_CN,
    # --- personal info ---
    '张福海': 'SAJID Muhammad（萨吉德）',
    '2362720049': '2362720019',
    '23计算机秋 2': '23计算机秋 1',
    '郭文平': '',
    # --- 1. Main Tasks and Objectives ---
    'With the rapid development of mobile healthcare technologies and the increasing demand for convenient medical services, intelligent healthcare applications have become an important tool for improving healthcare accessibility and patient experience. Traditional healthcare services often require patients to spend significant time searching for suitable doctors, booking appointments, and obtaining reliable medical information. Therefore, developing a comprehensive mobile healthcare platform can effectively bridge the gap between patients and healthcare providers.':
        ('With the rapid development of smart campus technologies and the continuously growing number of international students in Chinese universities, '
         'intelligent campus service applications have become an important tool for improving administrative efficiency and the student experience. '
         'Traditional campus services often require international students to spend significant time dealing with language barriers, fragmented information channels, '
         'and complicated administrative procedures such as enrollment registration, visa and residence permit handling, and course selection. '
         'Therefore, developing a comprehensive campus service platform can effectively bridge the gap between international students and university services.'),
    'Investigating existing mobile healthcare systems and technologies, particularly Android-based medical applications that integrate doctor appointment booking, symptom analysis, disease information retrieval, online consultation, and healthcare information services.':
        ('Investigating existing smart campus systems and technologies, particularly web-based campus service platforms that integrate enrollment guidance, '
         'campus life management, bilingual event notifications, campus navigation, intelligent FAQ assistance, and academic information services.'),
    'Analyzing the advantages and limitations of current healthcare applications and exploring improved system architectures, user interaction designs, and intelligent healthcare assistance methods to provide efficient, reliable, and user-friendly medical services.':
        ('Analyzing the advantages and limitations of current campus service applications and exploring improved system architectures, user interaction designs, '
         'and intelligent assistance methods to provide efficient, reliable, and user-friendly campus services for international students.'),
    # --- 2. Main Content and Basic Requirements ---
    '(1) Analysis of Existing Healthcare Application Technologies':
        '(1) Analysis of Existing Campus Service Application Technologies',
    'Study and analyze existing campus service application technologies, including:':
        'Study and analyze existing campus service application technologies, including:',
    'Mobile Application Development Technologies:': 'Web Frontend Development Technologies:',
    'Android Studio': 'HTML5',
    'Java Programming Language': 'CSS3',
    'XML-based User Interface Design': 'JavaScript (ES6)',
    'Material Design Components': 'Vue.js Framework',
    'Intelligent Healthcare Technologies:': 'Intelligent Campus Service Technologies:',
    'Symptom-based Disease Prediction': 'Multilingual Support and Translation Services',
    'Healthcare Recommendation Systems': 'Personalized Event and Service Recommendation Systems',
    'Medical Information Retrieval Systems': 'Campus Information Retrieval Systems',
    'Select appropriate technologies as the baseline framework and evaluate their performance, usability, scalability, and security in the healthcare application environment.':
        'Select appropriate technologies as the baseline framework and evaluate their performance, usability, scalability, and security in the campus service application environment.',
    '(2) Implementation and Deployment of the Healthcare System':
        '(2) Implementation and Deployment of the Campus Service System',
    'According to the practical requirements of modern healthcare services:':
        'According to the practical requirements of international student services:',
    'Design and develop a complete healthcare mobile application.':
        'Design and develop a complete campus service web platform.',
    'Implement doctor appointment booking functionality.':
        'Implement enrollment guidance, document checklist, and visa reminder functionality.',
    'Develop symptom-based primary disease analysis modules.':
        'Develop campus navigation and campus life service modules.',
    'Integrate real-time doctor-patient communication services.':
        'Integrate bilingual event notification and campus news services.',
    'Provide healthcare news and medical information feeds.':
        'Provide an intelligent FAQ assistant with multilingual support.',
    'The application should effectively provide healthcare assistance and medical service management through an integrated mobile platform.':
        'The platform should effectively provide campus service assistance and information management for international students through an integrated web platform.',
    # --- 4. Main References ---
    '[1] Android Studio. Android Application Development Documentation. Google Developers, 2025.':
        '[1] MDN Web Docs. HTML, CSS, and JavaScript Web Development Documentation. Mozilla, 2025.',
    '[3] TensorFlow Lite. Machine Learning for Mobile Healthcare Applications. TensorFlow Documentation, 2025.':
        '[3] Smart Campus. Intelligent Campus Service Systems: Architectures, Applications and Development Trends. Journal of Educational Technology, 2024.',
    '[4] Mobile Health. Recent Advances in Mobile Healthcare Systems and Telemedicine Applications. Journal of Medical Systems, 2024.':
        '[4] International Student Services. Digital Support Platforms for International Students in Higher Education: Challenges and Opportunities. Higher Education Research, 2025.',
    '[5] Artificial Intelligence in Healthcare. Intelligent Symptom Analysis and Medical Recommendation Systems Based on Artificial Intelligence. International Journal of Medical Informatics, 2025.':
        '[5] Artificial Intelligence in Education. Intelligent Recommendation and Multilingual Information Services for Campus Platforms Based on Artificial Intelligence. International Journal of Educational Informatics, 2025.',
    # --- Project Summary ---
    'Doctor View is an Android-based intelligent healthcare application developed using Java and Android Studio. The system integrates doctor appointment booking, disease information retrieval, symptom-based primary disease analysis, real-time doctor-patient communication, healthcare news feeds, medical record management, and emergency healthcare services into a unified platform.':
        ('CampusEase is a web-based intelligent campus service platform developed using HTML5, CSS3, JavaScript, and the Vue.js framework. '
         'The system integrates enrollment guidance and document checklists, visa and residence permit reminders, campus navigation and campus life services, '
         'bilingual event notifications and campus news feeds, an intelligent FAQ assistant, and academic information management '
         'into a unified platform for international students.'),
    'The application aims to provide users with convenient access to healthcare resources, improve communication between patients and doctors, and offer intelligent healthcare assistance through modern mobile technologies and cloud-based services. By combining healthcare management and intelligent analysis features, the system seeks to enhance healthcare accessibility, efficiency, and user satisfaction while supporting digital healthcare transformation.':
        ('The platform aims to help international students overcome language barriers and fragmented information channels, '
         'improve communication between students and university administrative offices, and offer intelligent campus assistance through modern web '
         'technologies and cloud-based services. By combining campus service management and intelligent assistance features, the system seeks to enhance '
         'service accessibility, efficiency, and student satisfaction while supporting the digital transformation of university internationalization services.'),
}


def set_text(p, text):
    if p.runs:
        p.runs[0].text = text
        for r in p.runs[1:]:
            r._element.getparent().remove(r._element)
    else:
        p.add_run(text)


doc = Document(DST)
count = 0

def walk_paragraphs(paras):
    global count
    for p in paras:
        key = p.text.strip()
        if key in REPL:
            set_text(p, REPL[key])
            count += 1

walk_paragraphs(doc.paragraphs)
for tbl in doc.tables:
    for row in tbl.rows:
        seen = set()
        for cell in row.cells:
            if id(cell._tc) in seen:
                continue
            seen.add(id(cell._tc))
            walk_paragraphs(cell.paragraphs)
            for nested in cell.tables:
                for nrow in nested.rows:
                    for ncell in nrow.cells:
                        walk_paragraphs(ncell.paragraphs)

doc.save(DST)
print('replaced paragraphs:', count)
print('saved:', DST)
