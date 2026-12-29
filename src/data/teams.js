// The eight teams come from the official team emblems in the brand kit.
// Descriptions are DRAFT wording: edit them freely.
// Leader and members are set in members.js (field `team` and `role`).
export const teams = [
  {
    id: 'web', color: '#0F9D58', logo: 'images/teams/web.svg',
    name: { en: 'Web Development', ar: 'تطوير الويب' },
    summary: { en: 'Websites and web applications, from interface to server.', ar: 'مواقع وتطبيقات ويب، من الواجهة إلى الخادم.' },
    responsibilities: {
      en: ['Design and build interfaces', 'Develop server-side logic and data', 'Maintain BREAKERS web platforms'],
      ar: ['تصميم الواجهات وبناؤها', 'تطوير منطق الخادم والبيانات', 'صيانة منصات بريكرز على الويب'],
    },
  },
  {
    id: 'ai', color: '#0090C8', logo: 'images/teams/ai.svg',
    name: { en: 'Artificial Intelligence', ar: 'الذكاء الاصطناعي' },
    summary: { en: 'Machine learning and data-driven solutions.', ar: 'تعلّم الآلة والحلول المعتمدة على البيانات.' },
    responsibilities: {
      en: ['Prepare and study data', 'Train and evaluate models', 'Bring AI features into team projects'],
      ar: ['تجهيز البيانات ودراستها', 'تدريب النماذج وتقييمها', 'إدخال خصائص الذكاء الاصطناعي في مشاريع الفرق'],
    },
  },
  {
    id: 'cyber', color: '#C2000B', logo: 'images/teams/cyber.svg',
    name: { en: 'Cyber Security', ar: 'الأمن السيبراني' },
    summary: { en: 'Red Team finds what can be broken. Blue Team protects and responds.', ar: 'الفريق الأحمر يكشف ما يمكن اختراقه، والفريق الأزرق يحمي ويستجيب.' },
    responsibilities: {
      en: ['Red Team: test systems the way an attacker would, and report what can be broken', 'Blue Team: monitor and protect systems', 'Blue Team: detect attacks and respond'],
      ar: ['الفريق الأحمر: اختبار الأنظمة بأسلوب المهاجم والإبلاغ عن نقاط الاختراق', 'الفريق الأزرق: مراقبة الأنظمة وحمايتها', 'الفريق الأزرق: اكتشاف الهجمات والاستجابة لها'],
    },
    draft: false,
  },
  {
    id: 'flutter', color: '#1D62F0', logo: 'images/teams/flutter.svg',
    name: { en: 'Flutter', ar: 'فلاتر' },
    summary: { en: 'Mobile apps built with Flutter.', ar: 'تطبيقات الهاتف المبنية بإطار فلاتر.' },
    responsibilities: {
      en: ['Design mobile experiences', 'Build apps for Android and iOS', 'Test, release and maintain apps'],
      ar: ['تصميم تجربة الهاتف', 'بناء تطبيقات أندرويد و iOS', 'اختبار التطبيقات ونشرها وصيانتها'],
    },
  },
  {
    id: 'game', color: '#7B2BE8', logo: 'images/teams/game.svg',
    name: { en: 'Game Development', ar: 'تطوير الألعاب' },
    summary: { en: 'Playable ideas: design, code and art.', ar: 'أفكار قابلة للعب: تصميم وبرمجة وفن.' },
    responsibilities: {
      en: ['Design gameplay and levels', 'Program game systems', 'Prototype and playtest'],
      ar: ['تصميم أسلوب اللعب والمراحل', 'برمجة أنظمة اللعبة', 'بناء النماذج الأولية وتجربتها'],
    },
  },
  {
    id: 'robotics', color: '#F07A00', logo: 'images/teams/robotics.svg',
    name: { en: 'Robotics', ar: 'الروبوتات' },
    summary: { en: 'Machines that sense, decide and move.', ar: 'آلات تستشعر وتقرّر وتتحرك.' },
    responsibilities: {
      en: ['Design mechanics and electronics', 'Program controllers and sensors', 'Build and test robots'],
      ar: ['تصميم الميكانيك والإلكترونيات', 'برمجة المتحكمات والحساسات', 'بناء الروبوتات واختبارها'],
    },
  },
  {
    id: 'media', color: '#E0297B', logo: 'images/teams/media.svg',
    name: { en: 'Media', ar: 'الإعلام' },
    summary: { en: 'The voice and the look of BREAKERS.', ar: 'صوت بريكرز وصورتها.' },
    responsibilities: {
      en: ['Photography and video', 'Design and social content', 'Cover events and activities'],
      ar: ['التصوير الفوتوغرافي والفيديو', 'التصميم ومحتوى التواصل', 'تغطية الفعاليات والأنشطة'],
    },
  },
  {
    id: 'management', color: '#D9A21B', logo: 'images/teams/management.svg',
    name: { en: 'Management', ar: 'الإدارة' },
    summary: { en: 'Planning and coordination that keep the teams moving.', ar: 'التخطيط والتنسيق الذي يُبقي الفرق في حركة.' },
    responsibilities: {
      en: ['Plan activities and timelines', 'Coordinate between teams', 'Organise events and recruitment'],
      ar: ['تخطيط الأنشطة والجداول', 'التنسيق بين الفرق', 'تنظيم الفعاليات والاستقطاب'],
    },
  },
];
export const teamById = (id) => teams.find((x) => x.id === id);
