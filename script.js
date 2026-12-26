'use strict';
const root = document.documentElement;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const preferences = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Session-only preference. */ } }
};

// ─── Motion ─────────────────────────────────────────────────────
// Every scripted animation goes through play(), so all of them can be cancelled at once.
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';
const running = new Set();
function allowsMotion() {
  const state = root.dataset.motion;
  return state ? state === 'running' : !motionQuery.matches;
}
function play(element, frames, options = {}) {
  if (!element?.animate || !allowsMotion() || document.hidden) return null;
  const animation = element.animate(frames, { duration: 600, easing: EASE_OUT, fill: 'backwards', ...options });
  running.add(animation);
  const done = () => running.delete(animation);
  animation.finished.then(done, done);
  return animation;
}
function settle() {
  running.forEach(animation => animation.cancel());
  running.clear();
}
document.addEventListener('motionchange', () => { if (!allowsMotion()) settle(); });

$('#year').textContent = new Date().getFullYear();
$('.when').hidden = false;

// ─── Language ───────────────────────────────────────────────────
// Translations are applied as text nodes, never innerHTML, so a string can
// never inject markup. `**…**` becomes <strong> and `*…*` becomes <em> by
// building real elements — that keeps one dictionary key per sentence, which
// matters because EN and TH put the emphasised phrase in different places.
function setText(el, str) {
  el.replaceChildren(...str.split(/(\*\*.+?\*\*|\*.+?\*)/).filter(Boolean).map(part => {
    const [, stars, words] = part.match(/^(\*\*?)(.+?)\*+$/) ?? [];
    if (!stars) return part;
    const strong = document.createElement(stars === '**' ? 'strong' : 'em');
    strong.textContent = words;
    return strong;
  }));
}

const TRANSLATIONS = {
  en: {
    'papers.cited': 'cited',
    'link.scholar.desc': '141 citations · h-index 6',
    'thesis.abstract': 'Proposes *Motion in Mind* — a framework connecting challenge-based gamification with multiple-choice question design. By applying game refinement theory to educational assessment, the work reveals how difficulty calibration, time pressure, and framing effects shape motivation and learning outcomes. Validated through studies with Kahoot-based quizzing in real classroom environments.',
    'thesis.step.0': 'Curiosity & Motivation',
    'thesis.step.1': 'Challenge-Based Gamification',
    'thesis.step.2': 'MCQ Assessment Design',
    'thesis.step.3': 'Motion in Mind',
    'thesis.step.4': 'Learning Outcomes',
    'tab.home': 'Home',
    'cite.summary': 'citations, h-index 6',
    'glass.feed': 'Feed',
    'glass.flip': 'Flip',
    'glass.pour': 'Pour',
    'glass.open': 'Open',
    'papers.filter': 'Filter publications',
    'papers.all': 'All papers',
    'papers.count': '{count} papers to explore',
    'about.portrait': 'The real Bell.',
    'blend.hint': 'Two notes in the same blend. Tap to explore.',
    'blend.achiever': 'The Achiever',
    'blend.empathy': 'The Protagonist & The Advocate',
    "motion.pause": "Pause animations",
    "motion.play": "Play animations",
    "motion.reduced": "Play animations — currently reduced by your device setting",
    "shelf.title": "Motion in Mind",
    "shelf.brief": "How challenge and question design shape learning. My doctoral research at JAIST.",
    "shelf.flip": "Flip the cover",
    "shelf.back": "Research map",
    "shelf.read": "Read thesis",
    "cloud.label": "Research areas — choose a field to explore",
    "cloud.hint": "Choose a field. Follow the connected ideas.",
    "cloud.reset": "Show all connections",
    "cloud.tag.0": "Challenge-Based",
    "cloud.tag.1": "Game Refinement",
    "cloud.tag.2": "Machine Learning",
    "cloud.tag.3": "Player Experience",
    "cloud.tag.4": "Personalization",
    "cloud.tag.5": "Micro-learning",
    "cloud.tag.6": "Engagement",
    "cloud.tag.7": "Adaptive Quiz",
    "cloud.tag.8": "Human-AI Interaction",
    "cloud.tag.9": "Kahoot",
    "cloud.tag.10": "Mathematical Models",
    "cloud.tag.11": "Knowledge Recommender",
    "cloud.tag.12": "Learning Science",
    "cloud.tag.13": "Game Informatics",
    "cloud.tag.14": "LLM",
    "cloud.tag.15": "Adult Education",
    "cloud.tag.16": "Game-Based Learning",
    "cloud.tag.17": "Continuing Education",
    "cloud.tag.18": "Entertainment Value",
    "cloud.tag.19": "Lifestyle Integration",
    "feed.button": "Feed me cold brew",
    "feed.cup": "cup served",
    "feed.cups": "cups served",
    "feed.browser": "by you, in this browser",
    "feed.session": "by you, this visit",
    "feed.note.0": "Please feed me. Great ideas run on cold brew.",
    "feed.note.1": "Ahh, that's the good stuff. Thank you!",
    "feed.note.2": "One sip closer to my next idea.",
    "feed.note.3": "You bring the brew. I'll bring the curiosity.",
    "feed.note.5": "Five cups! You're officially my favourite barista.",
    "feed.note.10": "Ten cups. This tiny café has a regular!",
    "feed.note.25": "Twenty-five! I think we need a bigger coffee table.",
    "poster.research": "A curious mind.",
    "poster.about": "The real Bell.",
    "chapter.research.ai": "Learning that adapts to each learner, with quizzes and personalised feedback.",
    "chapter.research.notes": "Research notes",
    "chapter.research.game": "Using challenge and play to make classroom quizzes more engaging.",
    "chapter.research.entertainment": "Exploring what makes games enjoyable through game refinement theory.",
    "chapter.research.edtech": "Bringing AI-powered micro-learning into everyday life and work.",
    "chapter.research.detail.0": "Developing adaptive quiz systems and personalised learning experiences that respond to individual learners in real time — combining machine learning with insights from educational psychology to improve outcomes at scale.",
    "chapter.research.detail.1": "Examining how challenge-based gamification mechanics can transform classroom quizzing into engaging, rewarding experiences. Published research demonstrates significant gains in student engagement and knowledge retention.",
    "chapter.research.detail.2": "Applying game refinement theory and signal-processing models to measure and optimise the entertainment value of games — linking player experience to mathematical properties of game structure and design.",
    "chapter.research.detail.3": "Conducting and leading a strategic research-and-translation project — developing an AI-powered lifestyle-integrated micro-learning app for continuing education that meets adult learners in the flow of life and work.",
    "chapter.experience.detail.0": "Developing AI and LLM-based adaptive learning solutions for Continuing Education & Training (CET) courses, integrating advanced research practices into educational technology.",
    "chapter.experience.detail.1": "Led \"Improving Adaptive Learning for Professional Upskilling\" (funded by SkillsFuture Singapore / WDARF). Built Knowledge Unit Recommender, Adaptive Quiz, and LLM-based Personalised Feedback systems deployed on LMS.",
    "chapter.experience.detail.2": "Educational training for deep learning and reinforcement learning using MATLAB and Simulink. Organised seminars and webinars at JAIST to share MATLAB knowledge across academic communities.",
    "chapter.experience.detail.3": "Research on Gamification Design for Creative Processes; contributed to ongoing projects including COVID-19 game design studies.",
    "chapter.experience.detail.4": "Supported research and laboratory activities; Teaching Assistant for the Game Informatics course — student support, exam scoring, and LMS management.",
    "chapter.personality.detail.0": "Driven, ambitious, and deeply adaptable. Goal-oriented and invested in excellence and meaningful impact — motivated by achievement and the desire to inspire others through demonstrated success.",
    "chapter.personality.detail.1": "Charismatic and empathetic leader with a rich inner world — equally driven by inspiring others and understanding the world on a deeper, principled level. A natural bridge between vision and people.",
    "chapter.tap": "Tap Bell for a thought",
    "chapter.about.note": "A little work, a little wander.",
    "chapter.about.reply": "There’s always a side quest brewing.",
    "chapter.about.intro": "The person behind the papers.",
    "chapter.education.note": "Pick a stop along the way.",
    "chapter.education.reply": "Good questions take time to steep.",
    "chapter.education.intro": "From the first shot to a deeper brew.",
    "chapter.experience.note": "Every role adds a new flavour.",
    "chapter.experience.reply": "A little more of what went into the brew.",
    "chapter.experience.intro": "Where curiosity becomes practice.",
    "chapter.research.note": "Choose an ingredient to explore.",
    "chapter.research.reply": "Different ingredients. Connected questions.",
    "chapter.research.intro": "Four ingredients. One curious mind.",
    "chapter.publications.note": "Pick a paper for the finer details.",
    "chapter.publications.reply": "The full reading list is on Scholar.",
    "chapter.publications.intro": "Ideas, brewed into papers.",
    "chapter.personality.note": "Two ways to get to know me.",
    "chapter.personality.reply": "A blend of ambition and empathy.",
    "chapter.personality.intro": "A little of my personal blend.",
    "chapter.connect.note": "Research question or coffee chat?",
    "chapter.connect.reply": "Pull up a chair. Let’s talk.",
    "chapter.connect.intro": "Good conversations start here.",
    "chapter.about.contact": "Let’s connect",
    "chapter.about.summary": "Learning science at work. Games, little adventures, and café discoveries after hours.",
    "chapter.about.work": "In the lab",
    "chapter.about.life": "After hours",
    "chapter.about.blend": "Explore my personal blend",
    "chapter.thesis": "Open my doctoral thesis",
    "chapter.research.papers": "See the published work",
    "chapter.scholar": "View all on Google Scholar",
    "chapter.copy": "Copy email address",
    "chapter.profiles": "More places to find me",
    "chapter.copied": "Copied. Let’s talk!",
    "chapter.copy.fail": "Please copy: punyawee@ahlab.org",
    "cafe.brand": "Bell's little corner",
    "cafe.greeting": "Hi, I'm Bell.",
    "cafe.headline": "Always brewing something.",
    "cafe.name": "Dr. Punyawee Anunpattana",
    "cafe.role": "Research Fellow",
    "cafe.affiliation": "CHILL · AHLab · NUS, Singapore",
    "cafe.lede": "A curious mind exploring how we learn, through AI, play, and a good cup of coffee.",
    "cafe.explore": "Explore my research",
    "cafe.work": "Fresh from the lab",
    "cafe.journey": "From bean to brew",
    "cafe.beyond": "Beyond the lab",
    "cafe.menu": "Explore Bell's story",
    "cafe.topics": "Portfolio topics",
    "cafe.skip": "Skip to main content",
    "cafe.theme": "Toggle dark mode",
    "cafe.language": "Switch to Thai",
    'tab.about':        'About',
    'tab.education':    'Education',
    'tab.experience':   'Experience',
    'tab.research':     'Research',
    'tab.publications': 'Publications',
    'tab.personality':  'Personality',
    'tab.connect':      'Connect',
    'about.lede':       'Brewing education just like my daily cold brew: clean, bold, steeped to perfection, and zero bitter aftertaste.',
    'about.p1':         'My 9-to-5 basically makes me the head barista at the Learning Science × AI bar. I roast adaptive learning systems with gamified loops until the balance hits just right—locking learners into the zone before their dopamine and caffeine levels crash.',
    'about.p2':         'My research papers have racked up a casual **141 citations (h-index 6)**, obsessing over everything from challenge mechanics to Game Refinement Theory (yes, measuring flow state with the precision of a 0.1g digital coffee scale).',
    'about.p3':         'Off the clock? Full-on side quests: gaming, binge-watching shows, booking impromptu trips on zero free time, and cafe-hopping for specialty drinks with questionable main-character energy—muscular dark roasts, nerdy oat lattes, chunky cappuccinos, soft-boy matchas, and broody dark cocoas. Honestly, what is my life?!',
    'brew.espresso':    'Espresso',
    'brew.americano':   'Americano',
    'brew.coldbrew':    'Cold Brew',
    'research.empty':   'Pick a field to see what’s brewing.',
    'link.cv.desc':     'Request the full CV by email',
    'footer.brewed':    'Brewed in Singapore',
    'section.about':        'About',
    'section.education':    'Education',
    'section.experience':   'Experience',
    'section.research':     'Research',
    'section.publications': 'Publications',
    'section.personality':  'Personality',
    'section.connect':      'Connect',
    'research.ai-learning':   'AI-Driven Adaptive Learning',
    'research.gamification':  'Gamification in Education',
    'research.entertainment': 'Entertainment Computing & Game Informatics',
    'research.edtech':        'AI-powered Educational Technology',
    'link.cv':          'Curriculum Vitae',
    'link.linkedin':    'LinkedIn',
    'link.github':      'GitHub',
    'link.scholar':     'Google Scholar',
    'link.researchgate':'ResearchGate',
    'link.ahlab':       'AHLab Profile',
  },
  th: {
    'papers.cited': 'ครั้งที่ถูกอ้างอิง',
    'link.scholar.desc': '141 ครั้งที่ถูกอ้างอิง · h-index 6',
    'thesis.abstract': 'เสนอ *Motion in Mind* กรอบแนวคิดที่เชื่อมเกมมิฟิเคชันแบบใช้ความท้าทายเข้ากับการออกแบบข้อสอบปรนัย เมื่อนำทฤษฎี Game Refinement มาใช้กับการประเมินผลทางการศึกษา งานนี้แสดงให้เห็นว่าการปรับระดับความยาก แรงกดดันด้านเวลา และการวางกรอบคำถาม ส่งผลต่อแรงจูงใจและผลลัพธ์การเรียนรู้อย่างไร โดยทดสอบกับการทำแบบทดสอบผ่าน Kahoot ในห้องเรียนจริง',
    'thesis.step.0': 'ความอยากรู้และแรงจูงใจ',
    'thesis.step.1': 'เกมมิฟิเคชันแบบใช้ความท้าทาย',
    'thesis.step.2': 'การออกแบบข้อสอบปรนัย',
    'thesis.step.3': 'Motion in Mind',
    'thesis.step.4': 'ผลลัพธ์การเรียนรู้',
    'tab.home': 'หน้าแรก',
    'cite.summary': 'ครั้งที่ถูกอ้างอิง, h-index 6',
    'glass.feed': 'เติม',
    'glass.flip': 'พลิกดู',
    'glass.pour': 'รินดู',
    'glass.open': 'เปิดดู',
    'papers.filter': 'กรองผลงานตามปี',
    'papers.all': 'ผลงานทั้งหมด',
    'papers.count': 'มี {count} เรื่องให้ลองอ่าน',
    'about.portrait': 'เบลล์ตัวจริง',
    'blend.hint': 'สองรสชาติในเบลนด์เดียวกัน ลองแตะเพื่อรู้จักกันมากขึ้น',
    'blend.achiever': 'ผู้มุ่งมั่นสู่ความสำเร็จ',
    'blend.empathy': 'ผู้สร้างแรงบันดาลใจ และผู้เข้าใจผู้อื่น',
    "motion.pause": "หยุดแอนิเมชัน",
    "motion.play": "เล่นแอนิเมชัน",
    "motion.reduced": "เปิดแอนิเมชัน — ขณะนี้ลดการเคลื่อนไหวตามการตั้งค่าอุปกรณ์",
    "shelf.title": "Motion in Mind",
    "shelf.brief": "ความท้าทายและการออกแบบคำถาม ช่วยให้เราเรียนรู้อย่างไร — งานปริญญาเอก JAIST",
    "shelf.flip": "พลิกปกหนังสือ",
    "shelf.back": "แผนภาพงานวิจัย",
    "shelf.read": "อ่านวิทยานิพนธ์",
    "cloud.label": "หัวข้องานวิจัย เลือกเพื่อสำรวจแนวคิดที่เชื่อมโยงกัน",
    "cloud.hint": "เลือกหัวข้อ แล้วตามไปดูแนวคิดที่เชื่อมโยงกัน",
    "cloud.reset": "ดูทุกความเชื่อมโยง",
    "cloud.tag.0": "ความท้าทายเป็นฐาน",
    "cloud.tag.1": "Game Refinement",
    "cloud.tag.2": "การเรียนรู้ของเครื่อง",
    "cloud.tag.3": "ประสบการณ์ผู้เล่น",
    "cloud.tag.4": "ปรับให้เหมาะกับบุคคล",
    "cloud.tag.5": "การเรียนรู้ทีละน้อย",
    "cloud.tag.6": "การมีส่วนร่วม",
    "cloud.tag.7": "แบบทดสอบปรับตัวได้",
    "cloud.tag.8": "ปฏิสัมพันธ์มนุษย์–AI",
    "cloud.tag.9": "Kahoot",
    "cloud.tag.10": "แบบจำลองคณิตศาสตร์",
    "cloud.tag.11": "ระบบแนะนำความรู้",
    "cloud.tag.12": "ศาสตร์การเรียนรู้",
    "cloud.tag.13": "สารสนเทศศาสตร์เกม",
    "cloud.tag.14": "LLM",
    "cloud.tag.15": "การศึกษาผู้ใหญ่",
    "cloud.tag.16": "การเรียนรู้ผ่านเกม",
    "cloud.tag.17": "การศึกษาต่อเนื่อง",
    "cloud.tag.18": "คุณค่าความบันเทิง",
    "cloud.tag.19": "ผสานกับชีวิตประจำวัน",
    "feed.button": "เติมโคลด์บรูว์ให้เบลล์",
    "feed.cup": "แก้วที่เสิร์ฟแล้ว",
    "feed.cups": "แก้วที่เสิร์ฟแล้ว",
    "feed.browser": "จากคุณ ในเบราว์เซอร์นี้",
    "feed.session": "จากคุณ ในการเข้าชมครั้งนี้",
    "feed.note.0": "เติมกาแฟให้หน่อยครับ ไอเดียดี ๆ ต้องมีโคลด์บรูว์",
    "feed.note.1": "อ้า… แก้วนี้ใช่เลย ขอบคุณครับ!",
    "feed.note.2": "อีกหนึ่งจิบ ใกล้ไอเดียใหม่อีกนิด",
    "feed.note.3": "คุณเติมกาแฟ ผมเติมความอยากรู้",
    "feed.note.5": "ห้าแก้วแล้ว! ยกให้เป็นบาริสต้าคนโปรดเลย",
    "feed.note.10": "สิบแก้วแล้ว คาเฟ่เล็ก ๆ นี้มีขาประจำแล้วครับ!",
    "feed.note.25": "ยี่สิบห้าแก้ว! สงสัยต้องหาโต๊ะกาแฟใหญ่กว่านี้",
    "poster.research": "เริ่มที่ความสงสัย",
    "poster.about": "ตัวจริงของเบลล์",
    "chapter.research.ai": "การเรียนรู้ที่ปรับให้เหมาะกับแต่ละคน ผ่านแบบทดสอบและคำแนะนำเฉพาะบุคคล",
    "chapter.research.notes": "อ่านเบื้องหลังงานวิจัย",
    "chapter.research.game": "ใช้ความท้าทายและการเล่น ให้แบบทดสอบในห้องเรียนน่าสนุกและมีส่วนร่วมมากขึ้น",
    "chapter.research.entertainment": "ค้นหาว่าอะไรทำให้เกมสนุก ผ่านทฤษฎี Game Refinement",
    "chapter.research.edtech": "นำการเรียนรู้สั้น ๆ ที่ขับเคลื่อนด้วย AI มาอยู่ในชีวิตและการทำงานประจำวัน",
    "chapter.research.detail.0": "พัฒนาระบบแบบทดสอบที่ปรับตามผู้เรียนและประสบการณ์เรียนรู้เฉพาะบุคคลแบบเรียลไทม์ โดยผสานแมชชีนเลิร์นนิงกับความเข้าใจจากจิตวิทยาการศึกษา เพื่อยกระดับผลลัพธ์การเรียนรู้ในวงกว้าง",
    "chapter.research.detail.1": "ศึกษาว่ากลไกเกมที่ใช้ความท้าทายเปลี่ยนการทำแบบทดสอบในห้องเรียนให้มีส่วนร่วมและรู้สึกคุ้มค่าได้อย่างไร งานวิจัยที่ตีพิมพ์แสดงผลด้านการมีส่วนร่วมและการจดจำความรู้",
    "chapter.research.detail.2": "ประยุกต์ทฤษฎี Game Refinement และแบบจำลองการประมวลผลสัญญาณเพื่อวัดและพัฒนาความสนุกของเกม โดยเชื่อมประสบการณ์ผู้เล่นเข้ากับคุณสมบัติทางคณิตศาสตร์ของโครงสร้างและการออกแบบเกม",
    "chapter.research.detail.3": "ทำและนำโครงการวิจัยสู่การใช้งานจริง โดยพัฒนาแอปไมโครเลิร์นนิงที่ใช้ AI และผสานกับวิถีชีวิต ให้ผู้ใหญ่เรียนรู้ต่อเนื่องได้ระหว่างการใช้ชีวิตและทำงาน",
    "chapter.experience.detail.0": "พัฒนาโซลูชันการเรียนรู้แบบปรับตัวด้วย AI และ LLM สำหรับหลักสูตร Continuing Education & Training (CET) โดยนำแนวทางวิจัยมาประยุกต์ใช้กับเทคโนโลยีการศึกษา",
    "chapter.experience.detail.1": "นำโครงการ Improving Adaptive Learning for Professional Upskilling ซึ่งได้รับทุนจาก SkillsFuture Singapore / WDARF พัฒนาระบบแนะนำหน่วยความรู้ แบบทดสอบปรับตามผู้เรียน และคำแนะนำเฉพาะบุคคลด้วย LLM เพื่อใช้งานบน LMS",
    "chapter.experience.detail.2": "จัดอบรมด้าน Deep Learning และ Reinforcement Learning ด้วย MATLAB และ Simulink พร้อมจัดสัมมนาและเว็บบินาร์ที่ JAIST เพื่อแบ่งปันความรู้กับชุมชนวิชาการ",
    "chapter.experience.detail.3": "วิจัยการออกแบบ Gamification เพื่อกระบวนการสร้างสรรค์ และร่วมโครงการวิจัยอื่น รวมถึงการศึกษาออกแบบเกมเกี่ยวกับ COVID-19",
    "chapter.experience.detail.4": "สนับสนุนงานวิจัยและกิจกรรมในห้องปฏิบัติการ เป็นผู้ช่วยสอนวิชา Game Informatics ดูแลผู้เรียน ตรวจข้อสอบ และจัดการระบบ LMS",
    "chapter.personality.detail.0": "มุ่งมั่น ทะเยอทะยาน และปรับตัวได้ดี ให้ความสำคัญกับเป้าหมาย คุณภาพ และผลลัพธ์ที่มีความหมาย พร้อมส่งแรงบันดาลใจผ่านสิ่งที่ลงมือทำสำเร็จ",
    "chapter.personality.detail.1": "ชอบเชื่อมโยงผู้คนด้วยความเข้าอกเข้าใจ และมีโลกภายในที่ลึกซึ้ง สนใจทั้งการสร้างแรงบันดาลใจและการเข้าใจโลกอย่างมีหลักการ เชื่อมภาพอนาคตเข้ากับผู้คน",
    "chapter.tap": "แตะเบลล์เพื่ออ่านเกร็ดสั้น ๆ",
    "chapter.about.note": "เรื่องงานบ้าง เรื่องเที่ยวบ้าง",
    "chapter.about.reply": "มีเรื่องนอกตำราให้ลองเสมอ",
    "chapter.about.intro": "รู้จักคนเบื้องหลังงานวิจัย",
    "chapter.education.note": "ลองเลือกสักช่วงของการเดินทาง",
    "chapter.education.reply": "คำถามดี ๆ ต้องให้เวลาค่อย ๆ สกัด",
    "chapter.education.intro": "จากช็อตแรก สู่รสชาติที่ลึกขึ้น",
    "chapter.experience.note": "ทุกบทบาทเติมรสชาติใหม่",
    "chapter.experience.reply": "เบื้องหลังแก้วนี้มีอะไรอีกนิด",
    "chapter.experience.intro": "เมื่อความสงสัยได้ลงมือทำจริง",
    "chapter.research.note": "เลือกส่วนผสมที่อยากรู้จัก",
    "chapter.research.reply": "ต่างส่วนผสม แต่คำถามเชื่อมถึงกัน",
    "chapter.research.intro": "สี่ส่วนผสม จากความอยากรู้อยากเห็น",
    "chapter.publications.note": "เลือกสักเรื่อง แล้วอ่านรายละเอียดต่อ",
    "chapter.publications.reply": "ตามอ่านต่อได้ที่ Google Scholar",
    "chapter.publications.intro": "ไอเดียที่ค่อย ๆ ชงออกมาเป็นงานวิจัย",
    "chapter.personality.note": "อีกสองมุมให้ได้รู้จักกัน",
    "chapter.personality.reply": "ผสมความมุ่งมั่นกับความเข้าใจผู้คน",
    "chapter.personality.intro": "ส่วนผสมเล็ก ๆ ที่เป็นตัวผม",
    "chapter.connect.note": "คุยเรื่องวิจัย หรือพักจิบกาแฟดี",
    "chapter.connect.reply": "เลื่อนเก้าอี้มานั่ง แล้วคุยกันครับ",
    "chapter.connect.intro": "บทสนทนาดี ๆ เริ่มตรงนี้",
    "chapter.about.contact": "มาทำความรู้จักกัน",
    "chapter.about.summary": "ในแล็บค้นหาวิธีเรียนรู้ นอกแล็บสนุกกับเกม การเดินทาง และการค้นพบคาเฟ่ใหม่ ๆ",
    "chapter.about.work": "เรื่องในแล็บ",
    "chapter.about.life": "นอกเวลางาน",
    "chapter.about.blend": "รู้จักส่วนผสมที่เป็นผม",
    "chapter.thesis": "เปิดอ่านวิทยานิพนธ์ปริญญาเอก",
    "chapter.research.papers": "ดูผลงานวิจัยที่ตีพิมพ์",
    "chapter.scholar": "ดูผลงานทั้งหมดบน Google Scholar",
    "chapter.copy": "คัดลอกอีเมล",
    "chapter.profiles": "ช่องทางอื่น ๆ",
    "chapter.copied": "คัดลอกแล้ว ไว้คุยกันครับ",
    "chapter.copy.fail": "คัดลอกที่อยู่นี้ได้เลย: punyawee@ahlab.org",
    "cafe.brand": "มุมเล็ก ๆ ของ Bell",
    "cafe.greeting": "สวัสดีครับ ผมเบลล์",
    "cafe.headline": "มีเรื่องให้ชงเสมอ",
    "cafe.name": "Dr. Punyawee Anunpattana",
    "cafe.role": "นักวิจัย",
    "cafe.affiliation": "AHLab · NUS, สิงคโปร์",
    "cafe.lede": "ชอบค้นหาว่าคนเราเรียนรู้กันอย่างไร ผ่าน AI การเล่น และกาแฟดี ๆ สักแก้ว",
    "cafe.explore": "สำรวจงานวิจัย",
    "cafe.work": "ชงสดจากแล็บ",
    "cafe.journey": "จากเมล็ดสู่แก้ว",
    "cafe.beyond": "นอกเวลางาน",
    "cafe.menu": "สำรวจเรื่องราวของเบลล์",
    "cafe.topics": "หัวข้อในพอร์ตโฟลิโอ",
    "cafe.skip": "ข้ามไปยังเนื้อหา",
    "cafe.theme": "สลับธีมสว่างและมืด",
    "cafe.language": "เปลี่ยนเป็นภาษาอังกฤษ",
    'tab.about':        'เกี่ยวกับ',
    'tab.education':    'การศึกษา',
    'tab.experience':   'ประสบการณ์',
    'tab.research':     'งานวิจัย',
    'tab.publications': 'ผลงาน',
    'tab.personality':  'บุคลิกภาพ',
    'tab.connect':      'ติดต่อ',
    'about.lede':       'ตั้งใจเบลนด์การศึกษาให้คลีนและเข้มแบบ Cold Brew แช่มาอย่างเนียน ดื่มง่าย ไม่มีขมติดคอ',
    'about.p1':         'งานหลักคือยืนเป็นบาริสต้าหน้าบาร์ Learning Science x AI คั่วระบบ Adaptive Learning ผสม Gamification ให้รสชาติมันคลิก ล็อกโฟกัสคนเรียนให้อยู่หมัดก่อนเอนเนอร์จี้จะดีดตก',
    'about.p2':         'มีเปเปอร์ถูก cite ไปเบา ๆ **141 ครั้ง (h-index 6)** วิจัยวนไปทั้งเรื่อง Challenge mechanics ยัน Game refinement theory (คำนวณ Flow state แบบชั่งน้ำหนักเมล็ดกาแฟระดับทศนิยม)',
    'about.p3':         'นอกเวลาทำงานทำไร!?: เล่นเกม ดูหนัง ดูซีรีส์ ผจญภัยไม่หยุดหย่อน จัดทริปเที่ยวทั้งๆที่ไม่มีเวลา แล้วตระเวนตามล่า Specialty Coffee อเมริกาโน่คั่วกล้าม ลาเต้ตี๋แว่น คาปูชิอ้วง มัทฉะยิ้มหวาน โกโก้คมเข้ม อะไรวะเนี่ย!',
    'brew.espresso':    'เอสเปรสโซ',
    'brew.americano':   'อเมริกาโน',
    'brew.coldbrew':    'โคลด์บรูว์',
    'research.empty':   'เลือกสักหัวข้อ แล้วดูว่ากำลังต้มอะไรอยู่',
    'link.cv.desc':     'ขอ CV ฉบับเต็มทางอีเมล',
    'footer.brewed':    'ชงที่สิงคโปร์',
    'section.about':        'เกี่ยวกับฉัน',
    'section.education':    'การศึกษา',
    'section.experience':   'ประสบการณ์',
    'section.research':     'งานวิจัย',
    'section.publications': 'ผลงาน',
    'section.personality':  'บุคลิกภาพ',
    'section.connect':      'ติดต่อ',
    'research.ai-learning':   'การเรียนรู้แบบปรับตัวด้วย AI',
    'research.gamification':  'การใช้เกมในการศึกษา',
    'research.entertainment': 'การคำนวณเพื่อความบันเทิง & Game Informatics',
    'research.edtech':        'เทคโนโลยีการศึกษาด้วย AI',
    'link.cv':          'ประวัติย่อ (CV)',
    'link.linkedin':    'LinkedIn',
    'link.github':      'GitHub',
    'link.scholar':     'Google Scholar',
    'link.researchgate':'ResearchGate',
    'link.ahlab':       'โปรไฟล์ AHLab',
  }
};

const text = key => TRANSLATIONS[root.lang]?.[key] ?? TRANSLATIONS.en[key];
// Point an element at another string; it then follows language changes by itself.
function translate(el, key) {
  el.dataset.i18n = key;
  setText(el, text(key));
}

(function initLanguage() {
  const button = $('.lang-toggle');
  function apply(lang) {
    root.lang = lang;
    root.dataset.lang = lang;
    $$('[data-i18n]').forEach(el => { if (text(el.dataset.i18n) !== undefined) setText(el, text(el.dataset.i18n)); });
    $$('[data-i18n-aria]').forEach(el => { if (text(el.dataset.i18nAria)) el.setAttribute('aria-label', text(el.dataset.i18nAria)); });
    button.textContent = lang === 'en' ? 'ไทย' : 'EN';
    button.lang = lang === 'en' ? 'th' : 'en';
    preferences.set('lang', lang);
    document.dispatchEvent(new Event('langchange'));
  }
  button.hidden = false;
  button.addEventListener('click', () => apply(root.lang === 'en' ? 'th' : 'en'));
  apply(preferences.get('lang') === 'th' ? 'th' : 'en');
})();

// ─── Theme ──────────────────────────────────────────────────────
(function initTheme() {
  const button = $('.theme-toggle');
  function apply(theme) {
    root.dataset.theme = theme;
    preferences.set('theme', theme);
  }
  apply(preferences.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  button.hidden = false;
  button.addEventListener('click', () => apply(root.dataset.theme === 'dark' ? 'light' : 'dark'));
})();

// ─── Motion button ──────────────────────────────────────────────
(function initMotionControl() {
  const button = $('.motion-toggle');
  const saved = preferences.get('coffee-motion');
  let choice = ['running', 'paused'].includes(saved) ? saved : null;
  function label() {
    const key = allowsMotion() ? 'motion.pause' : !choice && motionQuery.matches ? 'motion.reduced' : 'motion.play';
    button.dataset.i18nAria = key;
    button.setAttribute('aria-label', text(key));
    button.title = text(key);
  }
  function apply() {
    // Follow the device by default; a deliberate local choice takes precedence.
    root.dataset.motion = choice ?? (motionQuery.matches ? 'paused' : 'running');
    label();
    document.dispatchEvent(new Event('motionchange'));
  }
  button.hidden = false;
  button.addEventListener('click', () => {
    choice = allowsMotion() ? 'paused' : 'running';
    preferences.set('coffee-motion', choice);
    apply();
  });
  motionQuery.addEventListener('change', apply);
  document.addEventListener('langchange', label);
  apply();
})();

// ─── Bell on the inner pages ────────────────────────────────────
// Tapping him toggles the cup; exploring a page always earns the reply.
function react(page, sip = true) {
  const pose = $('.comp .pose', page);
  if (!pose) return;
  pose.classList.toggle('sip', sip);
  translate($('.sayb', page), `chapter.${page.id}.${sip ? 'reply' : 'note'}`);
  play(pose, [{ rotate: '0deg' }, { rotate: '-5deg', offset: .4 }, { rotate: '0deg' }], { duration: 520 });
}
$$('.comp').forEach(button => {
  button.disabled = false;
  button.addEventListener('click', () => react(button.closest('.ch'), !$('.pose', button).classList.contains('sip')));
});

// ─── Nav marker ─────────────────────────────────────────────────
// One marker glides to the current page, or to whatever is being pointed at.
const markNav = (function initNav() {
  const nav = $('.nav');
  const marker = document.createElement('span');
  marker.className = 'marker';
  function mark(target) {
    const link = target ?? $('[aria-current]', nav);
    if (!link) return;
    $$('a', nav).forEach(item => item.classList.toggle('at', item === link));
    marker.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
    marker.style.width = `${link.offsetWidth}px`;
    marker.style.height = `${link.offsetHeight}px`;
  }
  nav.addEventListener('pointerover', event => {
    const link = event.pointerType === 'mouse' && event.target.closest('a');
    if (link) mark(link);
  });
  nav.addEventListener('pointerleave', () => mark());
  new ResizeObserver(() => mark()).observe(nav);
  document.addEventListener('langchange', () => mark());
  return () => {
    mark();
    if (!marker.isConnected) nav.prepend(marker); // Placed after its first position, so it does not slide in on load.
    const link = $('[aria-current]', nav);
    if (nav.scrollWidth > nav.clientWidth + 4) nav.scrollTo({ left: link.offsetLeft - 40, behavior: allowsMotion() ? 'smooth' : 'instant' });
  };
})();

// ─── Pages ──────────────────────────────────────────────────────
// One page at a time. Without JavaScript the complete, linked CV stays readable.
(function initPages() {
  const stage = $('.stage');
  const pages = new Map($$('.ch').map(page => [page.id, page]));
  const order = [...pages.keys()];
  const TITLES = '.facts, .always, .fdc, .band h1, .band .sub';
  const CARDS = '.thesis, .round, .coa, .rs > *, .row, .paper, .cupb, .det, .role, .ph, .sum, .af, .bag, .mail, .adr a, .nextb';
  let current = null;

  // Home ↔ inner page: the water rises or falls and Bell travels to his new place.
  // Inner ↔ inner: water and Bell stay put; words and cards slide in the direction of the menu.
  function travel(from, to, was) {
    const far = from.id === 'home' || to.id === 'home';
    const side = Math.sign(order.indexOf(to.id) - order.indexOf(from.id));
    const flow = 'cubic-bezier(.5,0,.1,1)';
    from.classList.add('leaving');
    from.inert = true;
    const still = `translateY(${-was.scroll}px)`;
    const fade = play(from, [{ transform: still, opacity: 1 }, { transform: still, opacity: 0 }], { duration: 220, easing: 'ease-out', fill: 'both' });
    const left = () => { from.classList.remove('leaving'); from.inert = false; fade.cancel(); };
    fade.finished.then(left, left);
    play(stage, [{ height: `${was.height}px` }, { height: `${stage.offsetHeight}px` }], { duration: 620, easing: 'cubic-bezier(.4,0,.1,1)' });
    if (far) {
      const sea = $('.sea', to);
      const level = getComputedStyle(sea).getPropertyValue('--lv');
      play(sea, [{ height: `${was.sea}px` }, { height: `${sea.offsetHeight}px` }], { duration: 900, easing: flow });
      $$('.wv', sea).forEach(wave => play(wave, [{ '--lv': was.level }, { '--lv': level }], { duration: 1100, easing: flow }));
      const bell = $('.pose', to);
      const now = bell.getBoundingClientRect();
      play(bell, [{ transformOrigin: '0 0', transform: `translate(${was.bell.left - now.left}px, ${was.bell.top - now.top}px) scale(${was.bell.height / now.height})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 950 });
    }
    $$(TITLES, to).forEach((el, i) => play(el, [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: (far ? 340 : 60) + i * 60 }));
    play($('.sayb', to), [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: far ? 620 : 260 });
    $$(CARDS, to).forEach((el, i) => play(el, [{ opacity: 0, translate: far ? '0 48px' : `${side * 48}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 800, delay: (far ? 260 : 90) + Math.min(i, 7) * 50 }));
  }

  function show(id, navigated = true) {
    if (id === current || !pages.has(id)) return;
    settle();
    const from = pages.get(current), to = pages.get(id);
    const moving = navigated && from && allowsMotion() && !document.hidden;
    const sea = moving && $('.sea', from);
    const was = moving && { scroll: scrollY, height: stage.offsetHeight, sea: sea.offsetHeight, level: getComputedStyle(sea).getPropertyValue('--lv'), bell: $('.pose', from).getBoundingClientRect() };
    current = id;
    pages.forEach((page, key) => page.classList.toggle('cur', key === id));
    $$('.nav a').forEach(link => {
      if (link.hash === `#${id}`) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    markNav();
    // Content, URL and focus update at once; motion never delays them.
    if (navigated) {
      to.inert = false;
      scrollTo({ top: 0, behavior: 'instant' });
      $('h1', to).focus({ preventScroll: true });
    }
    if (moving) travel(from, to, was);
    document.dispatchEvent(new CustomEvent('pagechange', { detail: { page: to } }));
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.hash.slice(1);
    if (!pages.has(id)) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    show(id);
  });
  // Hash links, refresh, Back and Forward, and shared page URLs all work.
  // Other hashes, such as the skip link's, leave the current page alone.
  const follow = () => show(location.hash.slice(1) || 'home');
  addEventListener('popstate', follow);
  addEventListener('hashchange', follow);

  root.classList.add('js');
  const first = location.hash.slice(1);
  show(pages.has(first) ? first : 'home', false);
})();

// ─── Thesis covers: every copy of the book shows the same side ──
$$('.bookbtn').forEach((button, _, buttons) => {
  button.disabled = false;
  button.addEventListener('click', () => {
    const turned = button.getAttribute('aria-pressed') !== 'true';
    buttons.forEach(book => {
      book.setAttribute('aria-pressed', String(turned));
      $('.book', book).classList.toggle('turned', turned);
    });
  });
});

// ─── Feed me cold brew ──────────────────────────────────────────
(function initFeeding() {
  const hero = $('.hero');
  const button = $('.hit', hero);
  const note = $('.nt', hero);
  const total = $('.total', hero);
  const burst = $('.burst', hero);
  const KEY = 'bell-cold-brews';
  const saved = Number(preferences.get(KEY));
  let count = Number.isSafeInteger(saved) && saved >= 0 ? saved : 0;

  burst.append(...Array.from({ length: 8 }, () => $('.amb', hero).cloneNode(true)));
  $$('.amb', burst).forEach(bean => bean.setAttribute('class', 'i'));

  function render() {
    total.textContent = new Intl.NumberFormat(root.lang).format(count);
    translate($('.units', hero), count === 1 ? 'feed.cup' : 'feed.cups');
    $('.pose', hero).classList.toggle('sip', count > 0);
    // Rises with each cup but stops short of the words above it.
    hero.style.setProperty('--lv', `${226 + Math.min(count, 10) * 6}px`);
  }
  function save() {
    preferences.set(KEY, String(count));
    translate($('.scope', hero), preferences.get(KEY) === String(count) ? 'feed.browser' : 'feed.session');
  }

  save();
  render();
  $('.tl', hero).hidden = false;
  button.disabled = false;
  document.addEventListener('langchange', render);

  button.addEventListener('click', () => {
    count = Math.min(count + 1, Number.MAX_SAFE_INTEGER);
    save();
    render();
    const celebrate = [5, 10, 25].includes(count);
    translate(note, `feed.note.${celebrate ? count : (count - 1) % 3 + 1}`);
    // One delivery per tap: the cup arrives, Bell sips, the note answers, the count goes up.
    play($('.rock', hero), [{ transform: 'none' }, { transform: 'translateY(-6px) rotate(-4deg)', offset: .4 }, { transform: 'rotate(2deg)', offset: .7 }, { transform: 'none' }], { duration: 640, easing: 'ease-out' });
    play($('.dlv', hero), [{ opacity: 0, transform: 'translate(64px,70px) rotate(18deg)' }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .65 }, { opacity: 0, transform: 'translate(-40px,-16px) rotate(-8deg)' }], { duration: 700, easing: 'ease-out' });
    play($('.plus1', hero), [{ opacity: 0, transform: 'translateY(14px) scale(.8)' }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .65 }, { opacity: 0, transform: 'translateY(-30px)' }], { duration: 900, easing: 'ease-out' });
    play(note, [{ opacity: .3, transform: 'translateY(8px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 420 });
    play(total, [{ transform: 'scale(1.45)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
    if (celebrate) [...burst.children].forEach((bean, i) => {
      const angle = i / 8 * Math.PI * 2;
      play(bean, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, offset: .2 }, { opacity: 0, transform: `translate(${Math.cos(angle) * 200}px, ${Math.sin(angle) * 180}px) rotate(${i * 55}deg)` }], { duration: 1100, delay: i * 14, easing: 'ease-out' });
    });
  });
})();

// ─── Water tilts after the mouse, then settles ──────────────────
(function initSlosh() {
  const hero = $('.hero');
  let goal = 0, tilt = 0, speed = 0, sloshing = false;
  function step() {
    speed = (speed + (goal - tilt) * .014) * .95;
    tilt += speed;
    if (!allowsMotion()) goal = tilt = speed = 0;
    hero.style.setProperty('--tilt', `${tilt.toFixed(2)}px`);
    sloshing = Math.abs(speed) + Math.abs(goal - tilt) > .06;
    if (sloshing) requestAnimationFrame(step);
  }
  function aim(value) {
    if (!allowsMotion()) return;
    goal = value;
    if (!sloshing) { sloshing = true; requestAnimationFrame(step); }
  }
  hero.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') aim((event.clientX / innerWidth - .5) * -26); });
  hero.addEventListener('pointerleave', () => aim(0));
})();

// ─── Research: a chosen field lights its own ideas ──────────────
(function initResearch() {
  const page = $('#research');
  const panel = $('.desc', page);
  const reset = $('.rst', page);
  const fields = $$('.kf', page);
  let chosen = null;

  function choose(field) {
    chosen = field;
    panel.classList.toggle('on', Boolean(field));
    fields.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.field === field)));
    $$('.kt', page).forEach(tag => tag.classList.toggle('lit', tag.dataset.field === field));
    $$('.dd, .art', panel).forEach(part => part.classList.toggle('on', part.dataset.field === field));
    reset.hidden = !field;
    react(page, Boolean(field));
    if (!field) return;
    $$('.kt.lit', page).forEach((tag, i) => play(tag, [{ transform: 'none' }, { transform: 'translateY(-7px)', offset: .4 }, { transform: 'none' }], { duration: 480, delay: i * 40 }));
    play($('.brew', panel), [{ transform: 'scale(0)' }, { transform: 'none' }], { duration: 800 });
    play($('.art.on', panel), [{ opacity: 0, transform: 'scale(.2) rotate(-60deg)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 150 });
    play($('.dd.on', panel), [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 480 });
  }

  fields.forEach(button => {
    button.disabled = false;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => choose(chosen === button.dataset.field ? null : button.dataset.field));
  });
  reset.addEventListener('click', () => {
    const previous = fields.find(button => button.dataset.field === chosen);
    choose(null);
    previous.focus();
  });
  // Opened notes stay open when the field changes.
  const notes = $$('.notes', page);
  notes.forEach(item => item.addEventListener('toggle', () => notes.forEach(other => { other.open = item.open; })));
})();

// ─── Publications: cards glide to their new places ──────────────
(function initPapers() {
  const page = $('#publications');
  const papers = $$('.paper', page);
  const pills = $$('.pill', page);
  const shown = () => papers.filter(paper => !paper.classList.contains('out'));
  const count = () => { $('.count', page).textContent = text('papers.count').replace('{count}', shown().length); };

  pills.forEach(pill => pill.addEventListener('click', () => {
    const { era } = pill.dataset;
    const before = new Map(shown().map(paper => [paper, paper.getBoundingClientRect()]));
    pills.forEach(other => other.setAttribute('aria-pressed', String(other === pill)));
    papers.forEach(paper => paper.classList.toggle('out', era !== 'all' && paper.dataset.era !== era));
    count();
    settle();
    shown().forEach(paper => {
      const was = before.get(paper), now = paper.getBoundingClientRect();
      if (was) play(paper, [{ translate: `${was.left - now.left}px ${was.top - now.top}px` }, { translate: '0 0' }], { duration: 620 });
      else play(paper, [{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { duration: 520 });
    });
  }));
  document.addEventListener('langchange', count);
  count();
  $('.row', page).hidden = false;
})();

// ─── Education: the chosen cup fills ────────────────────────────
(function initDegrees() {
  const page = $('#education');
  const cups = $$('.cupb', page);
  function choose(degree) {
    cups.forEach(cup => cup.setAttribute('aria-pressed', String(cup.dataset.degree === degree)));
    $$('.deg', page).forEach(item => item.classList.toggle('on', item.dataset.degree === degree));
  }
  cups.forEach(cup => {
    cup.disabled = false;
    cup.addEventListener('click', () => {
      choose(cup.dataset.degree);
      react(page);
      play($('.deg.on', page), [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 480 });
    });
  });
  choose('phd');
})();

// ─── Personality: one card turned at a time ─────────────────────
(function initBlend() {
  const cards = $$('.bag');
  function turn(card) {
    cards.forEach(other => {
      const on = other === card;
      const [front, back] = $$('.sd', other);
      other.setAttribute('aria-pressed', String(on));
      front.ariaHidden = String(on);
      back.ariaHidden = String(!on);
    });
  }
  cards.forEach(card => {
    card.disabled = false;
    card.addEventListener('click', () => {
      const open = card.getAttribute('aria-pressed') !== 'true';
      turn(open ? card : null);
      if (open) react($('#personality'));
    });
  });
  turn(null);
})();

// Opening any detail earns Bell's reply.
$('.stage').addEventListener('click', event => {
  const summary = event.target.closest('summary');
  if (summary && !summary.parentElement.open) react(summary.closest('.ch'));
});

// ─── Connect: copy the address ──────────────────────────────────
(function initCopy() {
  const button = $('.copy');
  button.hidden = false;
  button.addEventListener('click', async () => {
    let key = 'chapter.copied';
    try { await navigator.clipboard.writeText('punyawee@ahlab.org'); } catch { key = 'chapter.copy.fail'; }
    translate(button, key);
    react($('#connect'));
  });
  document.addEventListener('pagechange', () => translate(button, 'chapter.copy'));
})();

// ─── Glass drop ─────────────────────────────────────────────────
// Swells out of the mouse pointer over things you can touch, and trails it slightly.
(function initDrop() {
  const drop = document.createElement('div');
  drop.className = 'drop';
  drop.ariaHidden = 'true';
  const word = drop.appendChild(document.createElement('i'));
  document.body.append(drop);
  const SIZE = 92;
  let goal = null, at = null, moving = false;

  function step() {
    const pull = allowsMotion() ? .2 : 1;
    at.x += (goal.x - at.x) * pull;
    at.y += (goal.y - at.y) * pull;
    drop.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
    moving = Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) > .3;
    if (moving) requestAnimationFrame(step);
  }
  const hide = () => drop.classList.remove('show');
  document.addEventListener('pointermove', event => {
    const thing = event.pointerType === 'mouse' && event.target.closest?.('[data-glass]');
    if (!thing || event.target.closest('.cta')) return hide();
    // Held inside the picture or cup, so it never lies over the words beside it.
    const box = thing.getBoundingClientRect();
    goal = {
      x: Math.max(box.left, Math.min(event.clientX + 6, box.right - SIZE)),
      y: Math.max(box.top, Math.min(event.clientY - SIZE - 6, box.bottom - SIZE))
    };
    word.textContent = text(`glass.${thing.dataset.glass}`);
    if (!drop.classList.contains('show')) at = { ...goal };
    drop.classList.add('show');
    if (!moving) step();
  });
  root.addEventListener('pointerleave', hide);
  addEventListener('scroll', hide, { passive: true });
  document.addEventListener('pagechange', hide);
})();

// ─── Print: open every detail, then put each back ───────────────
(function initPrint() {
  let before = [];
  addEventListener('beforeprint', () => {
    if (before.length) return; // some browsers announce one print twice
    before = $$('details').map(item => [item, item.open, item.name]);
    // Named groups allow one open detail at a time, so the names step aside first.
    before.forEach(([item]) => item.removeAttribute('name'));
    before.forEach(([item]) => { item.open = true; });
  });
  addEventListener('afterprint', () => {
    before.forEach(([item, open]) => { item.open = open; });
    before.forEach(([item, , name]) => { if (name) item.name = name; });
    before = [];
  });
})();
