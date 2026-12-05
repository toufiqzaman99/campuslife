/* ============================================================
 * CampusEase — bilingual seed data
 * ------------------------------------------------------------
 * All core content is authored in both Chinese and English
 * ("bilingual by design") and is seeded into the database on
 * first run, so the FAQ engine and the map work offline.
 * ============================================================ */
const SEED = {
  /* ---------------- FAQ knowledge base ---------------- */
  faq: [
    {
      category: 'visa', keywords: ['visa', 'extend', 'extension', 'renew', 'expire', '签证', '延期', '续签', '过期'],
      question_en: 'How do I extend my visa?',
      question_zh: '如何办理签证延期？',
      answer_en: 'Apply at the International Student Office at least 30 days before your visa expires. Bring your passport, admission notice, JW202 form, fee payment receipt and a completed application form. The office submits your documents to the Entry-Exit Administration Bureau.',
      answer_zh: '请在签证到期前至少30天到国际学生办公室申请。携带护照、录取通知书、JW202表、缴费凭证和申请表，办公室将统一递交出入境管理局办理。',
    },
    {
      category: 'residence', keywords: ['residence permit', '居留许可', 'residence', 'police', 'registration', '住宿登记', '登记'],
      question_en: 'How do I apply for the residence permit?',
      question_zh: '如何办理居留许可？',
      answer_en: 'Within 30 days of arrival, register at the local police station for the accommodation registration form, then submit it with your passport, health certificate and admission documents at the International Student Office. Processing normally takes about 15 working days.',
      answer_zh: '入境后30天内，先到当地派出所办理住宿登记，再携带护照、体检证明和入学材料到国际学生办公室提交申请。办理时间约15个工作日。',
    },
    {
      category: 'enrollment', keywords: ['register', 'registration', 'enrollment', 'check in', '报到', '注册', '入学'],
      question_en: 'Where do I complete enrollment registration?',
      question_zh: '在哪里办理报到注册？',
      answer_en: 'Enrollment registration takes place at the International Student Office (Building 1, Room 208) during the first week of each semester. Bring your passport, admission notice, JW202 form, 8 passport photos and the tuition payment receipt.',
      answer_zh: '报到注册在每学期开学第一周，地点为国际学生办公室（1号楼208室）。请携带护照、录取通知书、JW202表、8张证件照和学费缴费凭证。',
    },
    {
      category: 'dorm', keywords: ['dormitory', 'dorm', 'housing', 'accommodation', '宿舍', '住宿', '寝室'],
      question_en: 'How do I apply for a dormitory?',
      question_zh: '如何申请宿舍？',
      answer_en: 'Submit a dormitory application through this platform or at the International Student Office before arrival. Room assignment results are published one week before the semester starts. Dormitory fees are charged per semester.',
      answer_zh: '可在本平台或到国际学生办公室提交宿舍申请。房间分配结果在开学前一周公布，住宿费按学期缴纳。',
    },
    {
      category: 'insurance', keywords: ['insurance', 'medical insurance', '保险', '医保'],
      question_en: 'Do I need medical insurance?',
      question_zh: '我需要购买医疗保险吗？',
      answer_en: 'Yes. All international students are required to purchase the university-recommended comprehensive medical insurance (about 800 RMB/year). It is paid together with tuition at registration.',
      answer_zh: '需要。所有国际学生须购买学校推荐的来华留学生综合医疗保险（约800元/年），与学费一同在注册时缴纳。',
    },
    {
      category: 'bank', keywords: ['bank', 'account', '银行卡', '银行', '开户'],
      question_en: 'How do I open a bank account?',
      question_zh: '如何办理银行卡？',
      answer_en: 'Take your passport, admission notice and a certificate of enrollment from the International Student Office to any Bank of China branch. The nearest branch is 5 minutes from the West Gate.',
      answer_zh: '携带护照、录取通知书和国际学生办公室开具的在读证明，到任意中国银行网点办理。最近网点距西大门步行5分钟。',
    },
    {
      category: 'sim', keywords: ['sim', 'phone', 'mobile', 'card', '手机卡', '电话卡', 'sim卡'],
      question_en: 'Where can I buy a SIM card?',
      question_zh: '在哪里可以办理手机卡？',
      answer_en: 'You can buy a SIM card with your passport at any China Mobile, China Unicom or China Telecom store. The campus supermarket also sells prepaid cards.',
      answer_zh: '凭护照可在任意中国移动、中国联通或中国电信营业厅办理手机卡，校内超市也有预付费电话卡出售。',
    },
    {
      category: 'course', keywords: ['course', 'select', 'selection', 'class', '选课', '课程'],
      question_en: 'How do I select courses?',
      question_zh: '如何选课？',
      answer_en: 'Course selection opens on the academic affairs website during the first two weeks of each semester. You can also view your recommended courses in the Academic module of this platform.',
      answer_zh: '每学期开学前两周为选课时间，可在教务系统网站选课，也可在本平台“学业信息”模块查看推荐课程。',
    },
    {
      category: 'exam', keywords: ['exam', 'examination', 'test', '考试', '期末'],
      question_en: 'When is the final exam period?',
      question_zh: '期末考试在什么时候？',
      answer_en: 'Final exams are usually held in the last two weeks of the semester (week 17–18). The exact schedule is published in the Academic module one month in advance.',
      answer_zh: '期末考试一般在每学期最后两周（第17–18周）进行，具体安排提前一个月在“学业信息”模块公布。',
    },
    {
      category: 'library', keywords: ['library', 'card', 'borrow', '图书', '图书馆', '借书'],
      question_en: 'How do I get a library card?',
      question_zh: '如何办理图书证？',
      answer_en: 'Your campus card works as the library card. Activate it at the library service desk on the first floor with your student ID.',
      answer_zh: '校园卡即图书证，凭学生证到图书馆一楼服务台激活后即可借书。',
    },
    {
      category: 'medical', keywords: ['hospital', 'doctor', 'sick', 'medical', '医院', '看病', '生病', '就医'],
      question_en: 'What should I do if I am sick?',
      question_zh: '生病了怎么办？',
      answer_en: 'Visit the campus hospital (open 24/7) with your campus card and insurance. For emergencies, call 120. Serious cases are referred to the Taizhou Central Hospital.',
      answer_zh: '凭校园卡和保险单到校医院就诊（24小时开放）。紧急情况请拨打120，重症将转诊至台州市中心医院。',
    },
    {
      category: 'map', keywords: ['map', 'find', 'where', 'location', '地图', '在哪里', '位置'],
      question_en: 'How do I find places on campus?',
      question_zh: '如何找到校园内的地点？',
      answer_en: 'Open the Campus Life module — the interactive map shows all buildings, offices and services with bilingual labels, opening hours and route guidance.',
      answer_zh: '打开“校园生活”模块，交互式地图以双语标注了所有楼宇、办公室和服务设施，并附有开放时间和路线指引。',
    },
    {
      category: 'scholarship', keywords: ['scholarship', 'grant', '奖学金'],
      question_en: 'Can I apply for a scholarship?',
      question_zh: '我可以申请奖学金吗？',
      answer_en: 'Yes — Chinese Government Scholarship, Confucius Institute Scholarship and university scholarships are announced every March on this platform and the International Student Office bulletin.',
      answer_zh: '可以。中国政府奖学金、孔子学院奖学金和校级奖学金每年3月在本平台及国际学生办公室公告栏公布申请通知。',
    },
    {
      category: 'work', keywords: ['part time', 'job', 'work', 'internship', '兼职', '打工', '实习'],
      question_en: 'Can international students work part-time?',
      question_zh: '国际学生可以兼职吗？',
      answer_en: 'Part-time work and internships require approval from both the university and the Entry-Exit Administration. Apply at the International Student Office before signing any contract.',
      answer_zh: '兼职和实习须经学校和出入境管理局批准。请先到国际学生办公室申请，获得批准后再签订任何协议。',
    },
  ],

  /* ---------------- Campus POIs (demo coordinates near campus) ---------------- */
  pois: [
    { name_en: 'International Student Office', name_zh: '国际学生办公室', lat: 28.6662, lng: 121.4108, desc_en: 'Building 1, Room 208 · Mon–Fri 8:30–16:30', desc_zh: '1号楼208室 · 周一至周五 8:30–16:30', cat: 'office' },
    { name_en: 'Library', name_zh: '图书馆', lat: 28.6652, lng: 121.4126, desc_en: 'Open 8:00–22:00 · Campus card required', desc_zh: '开放时间 8:00–22:00 · 凭校园卡入馆', cat: 'study' },
    { name_en: 'Teaching Building 1', name_zh: '第一教学楼', lat: 28.6659, lng: 121.4120, desc_en: 'Chinese & language classes', desc_zh: '汉语及语言类课程', cat: 'study' },
    { name_en: 'Teaching Building 2', name_zh: '第二教学楼', lat: 28.6656, lng: 121.4134, desc_en: 'Computer science classes', desc_zh: '计算机类课程', cat: 'study' },
    { name_en: 'Student Canteen', name_zh: '学生食堂', lat: 28.6647, lng: 121.4118, desc_en: 'Open 6:30–19:00 · Muslim window available', desc_zh: '开放时间 6:30–19:00 · 设有清真窗口', cat: 'life' },
    { name_en: 'International Student Dormitory', name_zh: '留学生公寓', lat: 28.6642, lng: 121.4102, desc_en: '24h front desk · laundry & kitchen on each floor', desc_zh: '24小时前台 · 每层配有洗衣房和公共厨房', cat: 'life' },
    { name_en: 'Campus Hospital', name_zh: '校医院', lat: 28.6668, lng: 121.4142, desc_en: 'Open 24/7 · Emergency 120', desc_zh: '24小时开放 · 急救电话120', cat: 'life' },
    { name_en: 'Bank of China', name_zh: '中国银行', lat: 28.6672, lng: 121.4096, desc_en: 'Mon–Fri 9:00–17:00 · 5 min from West Gate', desc_zh: '周一至周五 9:00–17:00 · 距西大门5分钟', cat: 'life' },
    { name_en: 'West Gate', name_zh: '西大门', lat: 28.6670, lng: 121.4088, desc_en: 'Main gate · bus stop to city centre', desc_zh: '主校门 · 通往市区的公交站', cat: 'office' },
    { name_en: 'Gymnasium', name_zh: '体育馆', lat: 28.6640, lng: 121.4130, desc_en: 'Free for students with campus card', desc_zh: '凭校园卡免费使用', cat: 'life' },
    { name_en: 'Campus Supermarket', name_zh: '校园超市', lat: 28.6650, lng: 121.4105, desc_en: 'Open 8:00–22:00 · SIM cards available', desc_zh: '开放时间 8:00–22:00 · 可购电话卡', cat: 'life' },
  ],

  /* ---------------- Events (tagged for content-based recommendation) ---------------- */
  events: [
    { title_en: 'International Student Orientation', title_zh: '国际学生开学典礼', content_en: 'Welcome ceremony, campus tour and introduction to services. Meet at the International Student Office at 9:00.', content_zh: '欢迎仪式、校园参观与服务介绍。9:00在国际学生办公室集合。', category: 'orientation', date: '2026-09-08', tags: ['orientation', 'new', 'campus'] },
    { title_en: 'Chinese Corner', title_zh: '汉语角', content_en: 'Practice Chinese with local students every Wednesday evening. All levels welcome.', content_zh: '每周三晚与本地学生练习汉语，欢迎所有水平的学生参加。', category: 'culture', date: '2026-10-07', tags: ['chinese', 'culture', 'language'] },
    { title_en: 'Visa & Residence Permit Workshop', title_zh: '签证与居留许可办理讲座', content_en: 'Step-by-step guidance on visa extension and residence permit documents. Bring your passport.', content_zh: '签证延期与居留许可材料办理的详细指导，请携带护照。', category: 'service', date: '2026-10-15', tags: ['visa', 'service', 'residence'] },
    { title_en: 'Campus Sports Meeting', title_zh: '校运动会', content_en: 'Annual sports meeting. Sign up for events at the Gymnasium service desk.', content_zh: '年度运动会。请到体育馆服务台报名参赛项目。', category: 'activity', date: '2026-11-02', tags: ['sports', 'activity'] },
    { title_en: 'Scholarship Information Session', title_zh: '奖学金宣讲会', content_en: 'Learn about Chinese Government Scholarship and university scholarships: eligibility, materials and deadlines.', content_zh: '介绍中国政府奖学金和校级奖学金的申请条件、材料与截止时间。', category: 'service', date: '2026-11-20', tags: ['scholarship', 'service'] },
    { title_en: 'Mid-Autumn Festival Party', title_zh: '中秋联欢晚会', content_en: 'Mooncakes, performances and cultural exchange. All international students invited.', content_zh: '月饼、节目表演与文化交流，欢迎全体国际学生参加。', category: 'culture', date: '2026-09-25', tags: ['culture', 'festival', 'activity'] },
    { title_en: 'Career Workshop for International Students', title_zh: '国际学生就业讲座', content_en: 'Internship policies, CV writing and interview skills for international students in China.', content_zh: '面向国际学生的实习政策、简历撰写与面试技巧讲座。', category: 'activity', date: '2026-12-05', tags: ['career', 'internship', 'activity'] },
    { title_en: 'Health Check for Residence Permit', title_zh: '居留许可体检', content_en: 'Group health check arranged for new students. Meet at the campus hospital at 8:00, fasting required.', content_zh: '新生集体体检，8:00在校医院集合，需空腹。', category: 'service', date: '2026-09-12', tags: ['health', 'residence', 'new'] },
    { title_en: 'Winter Culture Night', title_zh: '冬季文化之夜', content_en: 'An evening of music, food and performances from around the world. Meet new friends at the Student Centre from 18:30.', content_zh: '来自世界各地的音乐、美食与表演之夜。18:30在学生活动中心结识新朋友。', category: 'culture', date: '2026-12-12', tags: ['culture', 'festival', 'activity'] },
    { title_en: 'Resume Clinic for International Students', title_zh: '国际学生简历门诊', content_en: 'One-to-one CV reviews and interview practice with the career centre. Bring a printed or digital copy of your CV.', content_zh: '就业中心提供一对一简历修改与面试练习，请携带纸质或电子版简历。', category: 'activity', date: '2026-12-18', tags: ['career', 'internship', 'activity'] },
    { title_en: 'Spring Festival Gala — Ticket Registration', title_zh: '春节联欢晚会——领票登记', content_en: 'Reserve your seat for the university Spring Festival Gala. Registration closes when seats are full.', content_zh: '预订学校春节联欢晚会座位，名额有限，报满即止。', category: 'culture', date: '2027-01-08', tags: ['culture', 'festival', 'chinese'] },
    { title_en: 'Dormitory Renewal Info Session', title_zh: '宿舍续住说明会', content_en: 'Everything you need to know about renewing your dormitory contract for next semester. Q&A with the housing office.', content_zh: '下学期宿舍续住手续说明，并设住宿办公室答疑环节。', category: 'service', date: '2027-01-12', tags: ['service', 'residence'] },
  ],

  /* ---------------- Announcements ---------------- */
  announcements: [
    { title_en: 'Office hours during the National Day holiday', title_zh: '国庆假期办公时间调整通知', content_en: 'The International Student Office is closed Oct 1–7. Emergencies: call the 24h duty line 0576-8888-0000.', content_zh: '国际学生办公室10月1日至7日休息。紧急情况请拨打24小时值班电话0576-8888-0000。', category: 'office', date: '2026-09-28' },
    { title_en: 'Residence permit documents due Oct 20', title_zh: '居留许可材料请于10月20日前提交', content_en: 'New students must submit residence permit materials before Oct 20. See the Enrollment module for the checklist.', content_zh: '新生请在10月20日前提交居留许可材料，材料清单见“入学指导”模块。', category: 'deadline', date: '2026-09-30' },
    { title_en: 'Course selection opens for Spring semester', title_zh: '春季学期选课开始', content_en: 'Course selection for the Spring semester runs Dec 15–28 on the academic affairs website.', content_zh: '春季学期选课时间为12月15日至28日，请在教务系统网站操作。', category: 'academic', date: '2026-12-10' },
    { title_en: 'Dormitory renewal for next semester', title_zh: '下学期宿舍续住通知', content_en: 'Students staying next semester must renew the dormitory contract before Jan 15.', content_zh: '下学期继续住宿的同学请在1月15日前办理宿舍续住手续。', category: 'dorm', date: '2026-12-20' },
    { title_en: 'Campus card top-up machine maintenance', title_zh: '校园卡充值机维护通知', content_en: 'Card top-up machines will be under maintenance Nov 3. Use the mobile payment top-up instead.', content_zh: '校园卡充值机将于11月3日维护，请使用手机充值。', category: 'office', date: '2026-10-30' },
    { title_en: 'Winter holiday travel registration', title_zh: '寒假出行登记', content_en: 'Students travelling outside Taizhou during the winter holiday should register their itinerary at the International Student Office before Jan 10.', content_zh: '寒假期间离开台州的学生请于1月10日前到国际学生办公室登记行程。', category: 'office', date: '2026-12-15' },
    { title_en: 'Scholarship applications open in March', title_zh: '三月奖学金申请开启', content_en: 'Prepare your transcript, recommendation letters and study plan now — Chinese Government Scholarship applications open in March.', content_zh: '请提前准备成绩单、推荐信和学习计划——中国政府奖学金将于三月开放申请。', category: 'academic', date: '2026-12-22' },
    { title_en: 'Library extended hours during exam week', title_zh: '考试周图书馆延长开放', content_en: 'The library will stay open until 23:00 from Dec 28 to Jan 15. Bring your campus card.', content_zh: '12月28日至1月15日图书馆开放至23:00，请携带校园卡。', category: 'academic', date: '2026-12-28' },
  ],

  /* ---------------- Enrollment document checklist ---------------- */
  checklist: [
    { id: 'passport', label_en: 'Passport (valid for at least 6 months)', label_zh: '护照（有效期6个月以上）', group: 'identity' },
    { id: 'admission', label_en: 'Admission Notice (original)', label_zh: '录取通知书（原件）', group: 'identity' },
    { id: 'jw202', label_en: 'Visa Application for Study in China (JW202 form)', label_zh: '外国留学人员来华签证申请表（JW202表）', group: 'identity' },
    { id: 'photos', label_en: '8 passport photos (2-inch)', label_zh: '8张两寸证件照', group: 'identity' },
    { id: 'health', label_en: 'Foreigner Physical Examination Form', label_zh: '外国人体格检查记录表', group: 'health' },
    { id: 'insurance', label_en: 'Insurance payment receipt (800 RMB/year)', label_zh: '保险缴费凭证（800元/年）', group: 'fee' },
    { id: 'tuition', label_en: 'Tuition payment receipt', label_zh: '学费缴费凭证', group: 'fee' },
    { id: 'dorm', label_en: 'Dormitory application form', label_zh: '宿舍申请表', group: 'life' },
  ],

  /* ---------------- Visa & residence permit guide ---------------- */
  visaGuide: [
    { title_en: 'Accommodation registration', title_zh: '住宿登记', detail_en: 'Register at the local police station within 24 hours of moving in.', detail_zh: '入住后24小时内到当地派出所办理住宿登记。' },
    { title_en: 'Health check', title_zh: '体检', detail_en: 'Complete the Foreigner Physical Examination at the designated hospital.', detail_zh: '到指定医院完成外国人体格检查。' },
    { title_en: 'Submit application', title_zh: '提交申请', detail_en: 'Submit passport, photos, health form, admission notice and insurance receipt to the International Student Office.', detail_zh: '将护照、照片、体检表、录取通知书和保险凭证提交至国际学生办公室。' },
    { title_en: 'Collect permit', title_zh: '领取居留许可', detail_en: 'Collect your residence permit at the Entry-Exit Administration about 15 working days later.', detail_zh: '约15个工作日后到出入境管理局领取居留许可。' },
  ],

  /* ---------------- Default deadlines ---------------- */
  deadlines: [
    { id: 'visa', title_en: 'Visa extension application', title_zh: '签证延期申请', due: '2027-01-10', priority: true },
    { id: 'residence', title_en: 'Residence permit documents', title_zh: '居留许可材料提交', due: '2026-12-20', priority: true },
    { id: 'fee', title_en: 'Spring tuition fee payment', title_zh: '春季学费缴纳', due: '2027-01-15', priority: false },
    { id: 'course', title_en: 'Course selection (Spring)', title_zh: '春季学期选课', due: '2026-12-28', priority: false },
  ],

  /* ---------------- Courses & academic calendar ---------------- */
  courses: [
    { code: 'CS101', name_en: 'Computer Fundamentals', name_zh: '计算机基础', teacher_en: 'Prof. Li Wei', teacher_zh: '李伟', time_en: 'Mon 8:00–9:40 · TB2-305', time_zh: '周一 8:00–9:40 · 2教305', credits: 3,
      slots: [{ d: 1, p: 1, room_en: 'TB2-305', room_zh: '2教305' }] },
    { code: 'CS210', name_en: 'Java Programming', name_zh: 'Java程序设计', teacher_en: 'Dr. Chen Ming', teacher_zh: '陈明', time_en: 'Tue 14:00–15:40 · TB2-402', time_zh: '周二 14:00–15:40 · 2教402', credits: 4,
      slots: [{ d: 2, p: 3, room_en: 'TB2-402', room_zh: '2教402' }] },
    { code: 'CS320', name_en: 'Web Development', name_zh: 'Web开发技术', teacher_en: 'Dr. Wang Fang', teacher_zh: '王芳', time_en: 'Wed 10:00–11:40 · TB2-508', time_zh: '周三 10:00–11:40 · 2教508', credits: 4,
      slots: [{ d: 3, p: 2, room_en: 'TB2-508', room_zh: '2教508' }] },
    { code: 'CH101', name_en: 'Comprehensive Chinese I', name_zh: '综合汉语（一）', teacher_en: 'Ms. Zhou Jing', teacher_zh: '周静', time_en: 'Mon/Wed 14:00–15:40 · TB1-201', time_zh: '周一/周三 14:00–15:40 · 1教201', credits: 6,
      slots: [{ d: 1, p: 3, room_en: 'TB1-201', room_zh: '1教201' }, { d: 3, p: 3, room_en: 'TB1-201', room_zh: '1教201' }] },
    { code: 'MA101', name_en: 'Advanced Mathematics', name_zh: '高等数学', teacher_en: 'Dr. Sun Qiang', teacher_zh: '孙强', time_en: 'Thu 8:00–9:40 · TB2-210', time_zh: '周四 8:00–9:40 · 2教210', credits: 4,
      slots: [{ d: 4, p: 1, room_en: 'TB2-210', room_zh: '2教210' }] },
    { code: 'EN102', name_en: 'Academic English', name_zh: '学术英语', teacher_en: 'Dr. Anna Smith', teacher_zh: 'Anna Smith', time_en: 'Fri 10:00–11:40 · TB1-305', time_zh: '周五 10:00–11:40 · 1教305', credits: 2,
      slots: [{ d: 5, p: 2, room_en: 'TB1-305', room_zh: '1教305' }] },
  ],

  calendar: [
    { date: '2026-09-07', title_en: 'Semester starts', title_zh: '开学' },
    { date: '2026-09-08', title_en: 'Enrollment registration', title_zh: '报到注册' },
    { date: '2026-10-01', title_en: 'National Day holiday', title_zh: '国庆假期' },
    { date: '2026-11-02', title_en: 'Sports meeting', title_zh: '校运动会' },
    { date: '2026-12-28', title_en: 'Review week', title_zh: '复习周' },
    { date: '2027-01-04', title_en: 'Final exams', title_zh: '期末考试' },
    { date: '2027-01-18', title_en: 'Winter holiday', title_zh: '寒假' },
  ],

  downloads: [
    { name_en: 'International Student Handbook', name_zh: '国际学生手册', file: '#', type: 'PDF' },
    { name_en: 'Visa & Residence Permit Application Form', name_zh: '签证与居留许可申请表', file: '#', type: 'PDF' },
    { name_en: 'Dormitory Application Form', name_zh: '宿舍申请表', file: '#', type: 'DOC' },
    { name_en: 'Campus Map (printable)', name_zh: '校园地图（打印版）', file: '#', type: 'PDF' },
  ],

  /* ---------------- Interests for content-based recommendation ---------------- */
  interestOptions: [
    { key: 'culture', label_en: 'Culture & festivals', label_zh: '文化与节日' },
    { key: 'chinese', label_en: 'Chinese language', label_zh: '汉语学习' },
    { key: 'sports', label_en: 'Sports', label_zh: '体育运动' },
    { key: 'career', label_en: 'Career & internship', label_zh: '就业与实习' },
    { key: 'service', label_en: 'Visa & admin services', label_zh: '签证与行政服务' },
    { key: 'scholarship', label_en: 'Scholarships', label_zh: '奖学金' },
  ],
};
