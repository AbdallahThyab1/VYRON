import {
  BrainCircuit,
  CalendarDays,
  Check,
  Compass,
  GraduationCap,
  Handshake,
  Lightbulb,
  Network,
  Radio,
  ScanEye,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export type Locale = 'en' | 'ar';
export type Localized = { en: string; ar: string };

export type NavItem = {
  path: string;
  label: Localized;
};

export const navItems: NavItem[] = [
  { path: '', label: { en: 'Home', ar: 'الرئيسية' } },
  { path: 'about', label: { en: 'About VYRON', ar: 'عن VYRON' } },
  { path: 'corporate', label: { en: 'Corporate', ar: 'الشركة الأم' } },
  { path: 'club', label: { en: 'VYRON Club', ar: 'VYRON Club' } },
  { path: 'culture', label: { en: 'Our Culture', ar: 'ثقافتنا' } },
  { path: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
];

export const ecosystem = [
  {
    title: { en: 'VYRON Corporate', ar: 'VYRON Corporate' },
    eyebrow: { en: 'Institutional path', ar: 'المسار المؤسسي' },
    description: {
      en: 'The institutional and product-building path, focused on long-term development, product innovation, and building a multi-product technology company.',
      ar: 'المسار المؤسسي ومسار بناء المنتجات، ويركز على التطوير طويل المدى، وابتكار المنتجات، وبناء شركة تقنية متعددة المنتجات.',
    },
    page: 'corporate',
    icon: ScanEye,
    points: [
      { en: 'Leading institutional direction', ar: 'قيادة التوجه المؤسسي' },
      { en: 'Building the shared identity', ar: 'بناء الهوية المشتركة' },
      { en: 'Following development and growth', ar: 'متابعة التطوير والنمو' },
    ],
  },
  {
    title: { en: 'VYRON Club', ar: 'VYRON Club' },
    eyebrow: { en: 'Student & community path', ar: 'المسار الطالبي والمجتمعي' },
    description: {
      en: 'A collaborative technology environment for learning, experimentation, knowledge-sharing, skill development, and collective growth.',
      ar: 'بيئة تقنية تعاونية للتعلم والتجربة وتبادل المعرفة وتطوير المهارات والنمو الجماعي.',
    },
    page: 'club',
    icon: Users,
    points: [
      { en: 'Learning and experimentation', ar: 'التعلم والتجربة' },
      { en: 'Technical activities and events', ar: 'الأنشطة والفعاليات التقنية' },
      { en: 'A community interested in technology', ar: 'مجتمع مهتم بالتكنولوجيا' },
    ],
  },
];

export const clubSpirit = [
  {
    title: { en: 'Open Community', ar: 'مجتمع منفتح' },
    description: {
      en: 'A welcoming environment built around shared interest in technology.',
      ar: 'بيئة مجتمعية منفتحة تقوم على الاهتمام المشترك بالتكنولوجيا.',
    },
    icon: Users,
  },
  {
    title: { en: 'Learning Environment', ar: 'بيئة للتعلم' },
    description: {
      en: 'An environment that encourages continuous learning and acquiring knowledge.',
      ar: 'بيئة تشجع على التعلم المستمر واكتساب المعرفة.',
    },
    icon: GraduationCap,
  },
  {
    title: { en: 'Space for Experimentation', ar: 'مساحة للتجربة' },
    description: {
      en: 'An opportunity to explore ideas, test approaches, and learn through practice.',
      ar: 'فرصة لاستكشاف الأفكار واختبار الأساليب والتعلم من التجربة العملية.',
    },
    icon: Lightbulb,
  },
  {
    title: { en: 'Member Collaboration', ar: 'تعاون بين الأعضاء' },
    description: {
      en: 'Encouraging interaction, cooperation, and shared contributions.',
      ar: 'تشجيع التفاعل والتعاون والمساهمات المشتركة.',
    },
    icon: Handshake,
  },
  {
    title: { en: 'Knowledge-Sharing', ar: 'مشاركة المعرفة' },
    description: {
      en: 'Exchanging knowledge, experiences, and useful technical information.',
      ar: 'تبادل المعرفة والخبرات والمعلومات التقنية المفيدة.',
    },
    icon: Network,
  },
  {
    title: { en: 'Skill Development', ar: 'تطوير المهارات' },
    description: {
      en: 'Developing practical and technical capabilities through learning and participation.',
      ar: 'تطوير القدرات العملية والتقنية من خلال التعلم والمشاركة.',
    },
    icon: Sparkles,
  },
  {
    title: { en: 'Teamwork', ar: 'العمل الجماعي' },
    description: {
      en: 'Working together while respecting different roles and contributions.',
      ar: 'العمل معًا مع احترام اختلاف الأدوار والمساهمات.',
    },
    icon: Workflow,
  },
  {
    title: { en: 'Technical Activities & Events', ar: 'أنشطة وفعاليات تقنية' },
    description: {
      en: 'Organizing educational and technology-related activities.',
      ar: 'تنظيم أنشطة تعليمية ومرتبطة بالتكنولوجيا.',
    },
    icon: CalendarDays,
  },
];

export const activities: Localized[] = [
  { en: 'Technical Workshops', ar: 'ورشات تقنية' },
  { en: 'Training Courses', ar: 'دورات تدريبية' },
  { en: 'Educational Seminars', ar: 'ندوات تعليمية' },
  { en: 'Knowledge-Sharing Sessions', ar: 'جلسات لمشاركة المعرفة' },
  { en: 'Practical Experimentation', ar: 'تجربة عملية' },
  { en: 'Technology Discussions', ar: 'نقاشات تقنية' },
  { en: 'Collaborative Activities', ar: 'أنشطة تعاونية' },
  { en: 'Projects and Events', ar: 'مشاريع وفعاليات' },
];

export interface VerifiedTeam {
  slug: string;
  title: Localized;
  purpose: Localized;
  icon: LucideIcon;
  responsibilities: Localized[];
}

export const verifiedTeams: VerifiedTeam[] = [
  {
    slug: 'technical-education-training',
    title: {
      en: 'Technical Education & Training Team',
      ar: 'فريق التعليم والتدريب التقني',
    },
    purpose: {
      en: 'Supporting technical learning and developing practical knowledge through educational and training activities.',
      ar: 'دعم التعلم التقني وتطوير المعرفة العملية من خلال الأنشطة التعليمية والتدريبية.',
    },
    icon: GraduationCap,
    responsibilities: [
      { en: 'Delivering technical workshops', ar: 'تقديم الورشات التقنية' },
      { en: 'Organizing training courses', ar: 'تنظيم الدورات التدريبية' },
      { en: 'Providing seminars and educational sessions', ar: 'تقديم الندوات والجلسات التعليمية' },
      { en: 'Sharing technical knowledge', ar: 'نشر المعرفة التقنية' },
      { en: 'Developing practical skills', ar: 'تطوير المهارات العملية' },
    ],
  },
  {
    slug: 'public-relations-partnerships',
    title: {
      en: 'Public Relations & Partnerships Team',
      ar: 'فريق العلاقات العامة والشراكات',
    },
    purpose: {
      en: 'Supporting external communication, relationship development, and cooperation opportunities.',
      ar: 'دعم التواصل الخارجي وتطوير العلاقات وفرص التعاون.',
    },
    icon: Handshake,
    responsibilities: [
      { en: 'Maintaining external communication', ar: 'الحفاظ على التواصل الخارجي' },
      { en: 'Building relationships with entities and institutions', ar: 'بناء العلاقات مع الجهات والمؤسسات' },
      { en: 'Developing cooperation opportunities', ar: 'تطوير فرص التعاون والشراكات' },
      { en: 'Coordinating with relevant external entities', ar: 'التنسيق مع الجهات الخارجية المعنية' },
      { en: "Supporting the Club's institutional presence", ar: 'دعم الحضور المؤسسي للنادي' },
    ],
  },
  {
    slug: 'marketing-social-media',
    title: {
      en: 'Marketing & Social Media Management Team',
      ar: 'فريق التسويق وإدارة صفحات التواصل الاجتماعي',
    },
    purpose: {
      en: "Managing the Club's marketing presence, digital communication, and social media content.",
      ar: 'إدارة الحضور التسويقي للنادي والتواصل الرقمي ومحتوى صفحات التواصل الاجتماعي.',
    },
    icon: Radio,
    responsibilities: [
      { en: 'Marketing and promotion', ar: 'التسويق والترويج' },
      { en: 'Managing social media pages', ar: 'إدارة صفحات التواصل الاجتماعي' },
      { en: 'Producing digital content', ar: 'صناعة المحتوى الرقمي' },
      { en: 'Preparing designs and publications', ar: 'إعداد التصاميم والمنشورات' },
      { en: 'Developing campaigns and interacting with audiences', ar: 'إعداد الحملات والتفاعل مع الجمهور' },
    ],
  },
  {
    slug: 'projects-events-management',
    title: {
      en: 'Projects & Events Management Team',
      ar: 'فريق إدارة المشاريع والفعاليات',
    },
    purpose: {
      en: 'Proposing, planning, coordinating, and evaluating projects and events.',
      ar: 'اقتراح المشاريع والفعاليات وتخطيطها وتنسيقها وتقييمها.',
    },
    icon: CalendarDays,
    responsibilities: [
      { en: 'Proposing projects and events', ar: 'اقتراح المشاريع والفعاليات' },
      { en: 'Planning and preparing execution plans', ar: 'التخطيط وإعداد الخطط التنفيذية' },
      { en: 'Coordinating between relevant entities and teams', ar: 'تنسيق العمل بين الجهات والفرق المعنية' },
      { en: 'Following implementation', ar: 'متابعة التنفيذ' },
      { en: 'Evaluating results', ar: 'تقييم النتائج' },
    ],
  },
  {
    slug: 'cybersecurity',
    title: {
      en: 'Cybersecurity Team',
      ar: 'فريق الأمن السيبراني',
    },
    purpose: {
      en: 'Promoting cybersecurity awareness and supporting educational and practical exploration of information and system protection.',
      ar: 'نشر الوعي بالأمن السيبراني ودعم الاستكشاف التعليمي والعملي لحماية المعلومات والأنظمة.',
    },
    icon: ShieldCheck,
    responsibilities: [
      { en: 'Exploring cybersecurity fields', ar: 'استكشاف مجالات الأمن السيبراني' },
      { en: 'Promoting security awareness', ar: 'نشر الوعي الأمني' },
      { en: 'Organizing educational and practical activities', ar: 'تنظيم الأنشطة التعليمية والتطبيقية' },
      { en: 'Introducing information and system protection concepts', ar: 'التعريف بمفاهيم حماية المعلومات والأنظمة' },
    ],
  },
  {
    slug: 'artificial-intelligence',
    title: {
      en: 'Artificial Intelligence Team',
      ar: 'فريق الذكاء الاصطناعي',
    },
    purpose: {
      en: 'Exploring artificial intelligence technologies and encouraging learning, experimentation, and innovation.',
      ar: 'استكشاف تقنيات الذكاء الاصطناعي وتشجيع التعلم والتجربة والابتكار.',
    },
    icon: BrainCircuit,
    responsibilities: [
      { en: 'Introducing artificial intelligence technologies', ar: 'التعريف بتقنيات الذكاء الاصطناعي' },
      { en: 'Exploring machine learning and intelligent applications', ar: 'استكشاف تعلم الآلة والتطبيقات الذكية' },
      { en: 'Organizing educational and applied activities', ar: 'تنظيم أنشطة تعليمية وتطبيقية' },
      { en: 'Encouraging experimentation and knowledge-sharing', ar: 'تشجيع التجربة والابتكار ومشاركة المعرفة' },
    ],
  },
];

export const culture = [
  {
    title: { en: 'Vision', ar: 'الرؤية' },
    description: {
      en: 'A clear direction, long-term objectives, and an understanding of what we want to build.',
      ar: 'وجود اتجاه واضح وهدف طويل المدى وفهم لما نريد بناءه.',
    },
    icon: ScanEye,
  },
  {
    title: { en: 'Process', ar: 'العملية' },
    description: {
      en: 'Turning vision into clear steps, organized work, and responsible execution.',
      ar: 'تحويل الرؤية إلى خطوات واضحة وعمل منظم وتنفيذ مسؤول.',
    },
    icon: Workflow,
  },
  {
    title: { en: 'Collaboration', ar: 'التعاون' },
    description: {
      en: 'Valuing every contribution, working as a team, and respecting different roles.',
      ar: 'تقدير مساهمة كل فرد والعمل بروح الفريق واحترام اختلاف الأدوار.',
    },
    icon: Handshake,
  },
  {
    title: { en: 'Learning', ar: 'التعلم' },
    description: {
      en: 'Treating learning, experimentation, and skill development as essential to the work.',
      ar: 'اعتبار التعلم والتجربة وتطوير المهارات جزءًا أساسيًا من العمل.',
    },
    icon: GraduationCap,
  },
  {
    title: { en: 'Innovation', ar: 'الابتكار' },
    description: {
      en: 'Creative thinking, exploring solutions, and not settling for conventional approaches.',
      ar: 'التفكير الإبداعي واستكشاف الحلول وعدم الاكتفاء بالطرق التقليدية.',
    },
    icon: Lightbulb,
  },
  {
    title: { en: 'Ownership', ar: 'تحمل المسؤولية' },
    description: {
      en: 'Caring about quality, committing to responsibilities, and owning outcomes.',
      ar: 'الاهتمام بجودة ما ينجز والالتزام بالمهام وتحمل مسؤولية النتائج.',
    },
    icon: Check,
  },
  {
    title: { en: 'Growth', ar: 'النمو' },
    description: {
      en: 'Continuous development across individuals, teams, and the wider ecosystem.',
      ar: 'التطور المستمر على مستوى الأفراد والفرق والمنظومة.',
    },
    icon: Sparkles,
  },
];

export const processSteps: Localized[] = [
  { en: 'Vision', ar: 'الرؤية' },
  { en: 'Planning', ar: 'التخطيط' },
  { en: 'Organization', ar: 'التنظيم' },
  { en: 'Work', ar: 'العمل' },
  { en: 'Experimentation', ar: 'التجربة' },
  { en: 'Development', ar: 'التطوير' },
  { en: 'Continuous Execution', ar: 'التنفيذ المستمر' },
];

export const corporateResponsibilities: Array<[Localized, Localized]> = [
  [
    { en: 'Leading institutional direction', ar: 'قيادة التوجه المؤسسي' },
    { en: 'Defining the general direction across VYRON.', ar: 'رسم الاتجاه العام الذي تسير عليه VYRON.' },
  ],
  [
    { en: 'Defining vision and objectives', ar: 'تحديد الرؤية والأهداف' },
    { en: 'Turning ambition into objectives that can be followed.', ar: 'صياغة الطموح وتحويله إلى أهداف قابلة للمتابعة.' },
  ],
  [
    { en: 'Supervising the general company path', ar: 'الإشراف على المسار العام للشركة' },
    { en: 'Following work in line with institutional direction.', ar: 'متابعة سير العمل بما يحقق الاتجاه المؤسسي.' },
  ],
  [
    { en: 'Building the institutional identity', ar: 'بناء الهوية المؤسسية' },
    { en: 'Developing VYRON identity consistently and clearly.', ar: 'تطوير هوية VYRON وتمثيلها بصورة متسقة وواضحة.' },
  ],
  [
    { en: 'Following development and growth', ar: 'متابعة التطوير والنمو' },
    { en: 'Understanding what the next stage requires.', ar: 'مواكبة ما يتحقق وتحديد ما يلزم للمرحلة التالية.' },
  ],
  [
    { en: 'Maintaining consistency', ar: 'المحافظة على الاتساق' },
    { en: 'Keeping the shared ecosystem aligned.', ar: 'ضمان انسجام توجهات VYRON مع هويتها المشتركة.' },
  ],
];

export const copy = {
  en: {
    siteTitle: 'VYRON — Driven by Vision. Built with the Process.',
    siteDescription:
      'VYRON is a multi-product technology company driven by vision and built with process — building innovative products, meaningful technological solutions, and a collaborative learning environment.',
    explore: 'Explore VYRON',
    ecosystem: 'Discover Our Ecosystem',
    teams: 'Explore Our Teams',
    culture: 'Discover Our Culture',
    learnMore: 'Learn more',
    responsibilities: 'Responsibilities',
    moreClub: 'More Than a Technology Community.',
    clubActivities: "Activities within the Club's scope.",
    shared: 'Different Roles. Shared Vision. One VYRON.',
    clubShared: 'Different Specializations. Shared Learning.',
    finalClub: 'Explore. Learn. Contribute. Grow.',
    finalClubCopy:
      'Discover a technology community where knowledge is shared, ideas are explored, and learning grows through collaboration.',
    contactTitle: "Let's connect.",
    contactCopy:
      'For business inquiries, potential collaborations, and general communication, connect with VYRON through its official contact channels.',
    noContact: "Official contact details will be added here as VYRON's communication channels are established.",
    homeIntro:
      'VYRON is a multi-product technology company driven by a broader vision: building innovative products, meaningful technological solutions, and an environment where people learn, experiment, and grow together.',
    cultureNote:
      'These axes express the philosophy proposed in the profile, not a formal policy or binding regulation.',
    heroEyebrow: 'Multi-Product Technology Company',
    heroHead1: 'Beyond a',
    heroHead2: 'single product.',
    identityRoles: 'Different roles.',
    identityShared: 'Shared vision.',
    identityOne: 'One VYRON.',
    ecosystemLabel: 'One ecosystem · two complementary paths',
    processLabel: 'From vision to continuous execution',
    processCopy:
      'Vision sets the direction. Process turns it into work that can be organized, tested, developed, and continued.',
    visionProcess: 'Driven by',
    visionProcess2: 'Vision.',
    builtProcess: 'Built with the',
    builtProcess2: 'Process.',
    clubPreviewEyebrow: 'Student & community path',
    clubPreviewTitle: 'Learn, experiment, and build together.',
    clubPreviewCopy:
      'Inside VYRON Club, six specializations contribute to one collaborative technology environment.',
    ctaEyebrow: 'A company and a community',
    ctaTitle1: 'Built together.',
    ctaTitle2: 'Driven by vision.',
    ctaButton: 'Discover VYRON Club',
    symbolCaption: '01 / One ecosystem',
    aboutEyebrow: '01 / About VYRON',
    aboutTitle: 'A vision becoming a company.',
    aboutP1:
      'VYRON is a Multi-Product Technology Company. It aims to build and develop multiple products and meaningful technological solutions under one shared institutional identity.',
    aboutP2:
      'VYRON is not a conventional software agency or a single-product company. It is a long-term building project: a vision transformed into organized, continuous work.',
    aboutFeatureEyebrow: 'A multi-product vision',
    aboutFeatureTitle: 'From a technical vision to a system of work.',
    factName: 'Official name',
    factNameDesc: 'Written in Latin letters. Not translated.',
    factPron: 'Pronunciation',
    factPronDesc: 'The name is pronounced as written.',
    factType: 'Company type',
    factTypeDesc: 'A company that builds across ideas and fields.',
    aboutPhilosophyEyebrow: 'Building philosophy',
    aboutPhilosophyTitle: 'Vision leads. Organized work shows the way.',
    aboutPhilosophyP:
      'Ambition alone is not enough. Vision becomes planning, organization, experimentation, development, and continuous execution.',
    aboutVisionNote:
      'VYRON presents its future vision as an ambition and direction, not as an achievement already accomplished.',
    corporateEyebrow: '02 / VYRON Corporate',
    corporateTitle: 'Building technology. Creating value.',
    corporateP:
      'VYRON Corporate represents the institutional and product-building path, reflecting the company’s general vision and direction in building and developing a multi-product technology company.',
    corporateFeatureEyebrow: 'Role within the ecosystem',
    corporateFeatureTitle:
      'Institutional direction for a company designed to grow across products and possibilities.',
    corporateExecEyebrow: 'Executive structure',
    corporateExecTitle: 'Founder & Chief Executive Officer (CEO)',
    corporateExecResp: 'Responsibilities',
    corporateExecCopy:
      'Leading VYRON. Setting direction and vision. Supervising company work. Following development and growth. Making executive decisions. Maintaining institutional direction.',
    corporateExecArabicLabel: 'Founder & Chief Executive Officer',
    clubEyebrow: 'VYRON COMMUNITY',
    clubHead1: 'A community built around',
    clubHead2: 'technology. Learning. Growth.',
    clubLearnExplore: 'LEARN · EXPLORE · BUILD',
    clubHeroP:
      'VYRON Club is the student and community path within the VYRON ecosystem. It provides a collaborative environment where individuals interested in technology can learn, experiment, exchange knowledge, develop practical skills, and contribute through shared activities.',
    clubDefH2a: 'Learn together.',
    clubDefH2b: 'Explore further.',
    clubDefP:
      'VYRON Club aims to provide a collaborative technology environment that encourages learning, skill development, experimentation, knowledge-sharing, and the organization of technical activities. It brings together individuals interested in technology in an environment where members can contribute, learn, and grow through collaboration.',
    clubArabicCopy:
      'يمثل VYRON Club المسار الطالبي والمجتمعي ضمن منظومة VYRON، ويهدف إلى توفير بيئة تقنية تعاونية تشجع على التعلم وتطوير المهارات والتجربة وتبادل المعرفة.',
    clubSpiritLabel: 'The spirit of the Club',
    clubActivitiesLabel: 'What happens inside VYRON Club',
    teamsLabel: 'Six specialized teams',
    teamsH2: 'Six teams. Different specializations. One community.',
    teamsCopy:
      'Each team contributes a distinct area of knowledge and activity, together creating a collaborative technology environment within VYRON Club.',
    collabEyebrow: 'Shared learning',
    collabCopy:
      'The teams bring different perspectives and activities while supporting the same community environment for learning, collaboration, and growth.',
    finalCultureEyebrow: 'Culture and community',
    finalCultureTitle1: 'Identity with a quiet confidence.',
    finalCultureTitle2: 'Ambitious, not exaggerated.',
    finalCultureP:
      'We balance ambition and construction, vision and execution, innovation and discipline, teamwork and independence, learning and experimentation.',
    cultureEyebrow: '03 / Our Culture',
    cultureTitle: 'Different contributions. Shared growth.',
    cultureP1:
      'VYRON culture extends the founder’s vision and philosophy of work through seven connected axes.',
    cultureFeatureEyebrow: 'Philosophy of work',
    contactEyebrow: '04 / Contact',
    contactCardEyebrow: 'Official contact details',
    contactCardH2a: 'Good conversations',
    contactCardH2b: 'start with a clear idea.',
    contactAsideEyebrow: 'What to reach out about',
    contactBusiness: 'Business inquiries',
    contactCollab: 'Potential collaborations',
    contactGeneral: 'General communication',
    contactNote: 'No form is shown until a real delivery channel is configured.',
    footerTagline: 'Driven by Vision. Built with the Process.',
    loadingText: 'VYRON / 01',
    menuClose: 'Close menu',
    menuOpen: 'Open menu',
    navLabel: 'Primary navigation',
    langLabel: 'Language selection',
    logoAlt: 'VYRON',
    symbolAlt: 'VYRON symbol',
    teamPurposePrefix: '',
    aboutVisualLabel: '3D visualization of the VYRON ecosystem',
    corporateVisualLabel: '3D visualization of modular product architecture',
    cultureVisualLabel: '3D visualization of VYRON cultural axes',
    nameField: 'Your name',
    emailField: 'Your email address',
    subjectField: 'Subject',
    messageField: 'Your message',
    sendMessage: 'Send Message',
    sending: 'Sending...',
    messageSuccess: 'Thank you. Your message has been received and stored securely.',
    messageError: 'An error occurred while submitting your message. Please try again.',
  },
  ar: {
    siteTitle: 'VYRON — تقودنا الرؤية. ويبنيها العمل المنظم.',
    siteDescription:
      'VYRON شركة تقنية متعددة المنتجات تقودها الرؤية ويبنيها العمل المنظم — تبني منتجات مبتكرة وحلولاً تقنية هادفة وبيئة تعلم تعاونية.',
    explore: 'اكتشف VYRON',
    ecosystem: 'اكتشف منظومتنا',
    teams: 'اكتشف فرقنا',
    culture: 'اكتشف ثقافتنا',
    learnMore: 'اعرف المزيد',
    responsibilities: 'المسؤوليات',
    moreClub: 'أكثر من مجتمع تقني.',
    clubActivities: 'أنشطة ضمن نطاق النادي.',
    shared: 'أدوار مختلفة. رؤية مشتركة. VYRON واحدة.',
    clubShared: 'تخصصات مختلفة. تعلم مشترك.',
    finalClub: 'استكشف. تعلم. ساهم. انمُ.',
    finalClubCopy:
      'اكتشف مجتمعًا تقنيًا تتشارك فيه المعرفة وتُستكشف فيه الأفكار وينمو فيه التعلم من خلال التعاون.',
    contactTitle: 'لنتواصل.',
    contactCopy:
      'للاستفسارات التجارية وفرص التعاون والتواصل العام، يمكن التواصل مع VYRON عبر قنواتها الرسمية.',
    noContact: 'ستتم إضافة بيانات التواصل الرسمية عند توفر قنوات الاتصال الخاصة بـ VYRON.',
    homeIntro:
      'VYRON شركة تقنية متعددة المنتجات تقودها رؤية أوسع: بناء منتجات مبتكرة وحلول تقنية ذات معنى وبيئة يتعلم فيها الأفراد ويجربون وينمون معًا.',
    cultureNote:
      'تعبر هذه المحاور عن الفلسفة المقترحة في الملف، ولا تقدم بوصفها سياسة رسمية أو لائحة إلزامية.',
    heroEyebrow: 'شركة تقنية متعددة المنتجات',
    heroHead1: 'ما وراء',
    heroHead2: 'منتج واحد.',
    identityRoles: 'أدوار مختلفة.',
    identityShared: 'رؤية مشتركة.',
    identityOne: 'VYRON واحدة.',
    ecosystemLabel: 'منظومة واحدة · مساران متكاملان',
    processLabel: 'من الرؤية إلى التنفيذ المستمر',
    processCopy:
      'تقودنا الرؤية، وتحول العملية الاتجاه إلى عمل يمكن تنظيمه وتجربته وتطويره واستمراره.',
    visionProcess: 'تقودنا',
    visionProcess2: 'الرؤية.',
    builtProcess: 'يبنيها',
    builtProcess2: 'العمل المنظم.',
    clubPreviewEyebrow: 'المسار الطالبي والمجتمعي',
    clubPreviewTitle: 'تعلم، جرب، وابنِ معًا.',
    clubPreviewCopy: 'داخل VYRON Club تتكامل ستة تخصصات في بيئة تقنية تعاونية.',
    ctaEyebrow: 'شركة ومجتمع',
    ctaTitle1: 'نبني معًا.',
    ctaTitle2: 'تقودنا الرؤية.',
    ctaButton: 'اكتشف VYRON Club',
    symbolCaption: '01 / منظومة واحدة',
    aboutEyebrow: '01 / عن VYRON',
    aboutTitle: 'رؤية تتحول إلى شركة.',
    aboutP1:
      'VYRON شركة تقنية متعددة المنتجات تهدف إلى بناء وتطوير منتجات متعددة وحلول تقنية ذات معنى تحت هوية مؤسسية مشتركة.',
    aboutP2:
      'ليست VYRON وكالة تقليدية أو شركة تقوم على منتج واحد. إنها مشروع بناء طويل المدى: رؤية تتحول إلى عمل منظم ومتواصل.',
    aboutFeatureEyebrow: 'منظومة متعددة المنتجات',
    aboutFeatureTitle: 'من امتلاك رؤية تقنية إلى بناء منظومة عمل.',
    factName: 'الاسم الرسمي',
    factNameDesc: 'يكتب بالأحرف اللاتينية ولا يترجم.',
    factPron: 'النطق',
    factPronDesc: 'ينطق كما هو مكتوب.',
    factType: 'نوع الشركة',
    factTypeDesc: 'كيان يبني عبر أفكار ومجالات مختلفة.',
    aboutPhilosophyEyebrow: 'فلسفة البناء',
    aboutPhilosophyTitle: 'الرؤية تقود، والعمل المنظم يبين الطريق.',
    aboutPhilosophyP:
      'الطموح وحده لا يكفي. تتحول الرؤية إلى تخطيط وتنظيم وتجربة وتطوير وتنفيذ مستمر.',
    aboutVisionNote:
      'تعرض VYRON رؤيتها المستقبلية بوصفها طموحًا واتجاهًا، لا إنجازًا قائمًا.',
    corporateEyebrow: '02 / VYRON Corporate',
    corporateTitle: 'بناء التقنية. تقديم القيمة.',
    corporateP:
      'يمثل VYRON Corporate المسار المؤسسي ومسار بناء المنتجات، ويعكس الرؤية العامة للشركة وتوجهها في بناء وتطوير كيان تقني متعدد المنتجات.',
    corporateFeatureEyebrow: 'الدور داخل المنظومة',
    corporateFeatureTitle: 'توجه مؤسسي لشركة تنمو عبر المنتجات والاحتمالات.',
    corporateExecEyebrow: 'الهيكل التنفيذي',
    corporateExecTitle: 'Founder & Chief Executive Officer (CEO)',
    corporateExecResp: 'المسؤوليات',
    corporateExecCopy:
      'قيادة VYRON. وضع التوجه والرؤية. الإشراف على أعمال الشركة. متابعة التطوير والنمو. اتخاذ القرارات التنفيذية. المحافظة على الاتجاه المؤسسي.',
    corporateExecArabicLabel: 'المؤسس والرئيس التنفيذي',
    clubEyebrow: 'مجتمع VYRON',
    clubHead1: 'مجتمع يقوم على',
    clubHead2: 'التكنولوجيا. التعلم. النمو.',
    clubLearnExplore: 'تعلم · استكشف · ابنِ',
    clubHeroP:
      'يمثل VYRON Club المسار الطالبي والمجتمعي ضمن منظومة VYRON. ويوفر بيئة تعاونية يتعلم فيها المهتمون بالتكنولوجيا ويجربون ويتبادلون المعرفة ويطورون مهاراتهم ويساهمون من خلال الأنشطة المشتركة.',
    clubDefH2a: 'تعلم معًا.',
    clubDefH2b: 'استكشف أبعد.',
    clubDefP:
      'يهدف VYRON Club إلى توفير بيئة تقنية تعاونية تشجع على التعلم وتطوير المهارات والتجربة وتبادل المعرفة وتنظيم الأنشطة التقنية. ويجمع المهتمين بالتكنولوجيا في بيئة تتيح المساهمة والتعلم والنمو من خلال التعاون.',
    clubArabicCopy:
      'يمثل VYRON Club المسار الطالبي والمجتمعي ضمن منظومة VYRON، ويهدف إلى توفير بيئة تقنية تعاونية تشجع على التعلم وتطوير المهارات والتجربة وتبادل المعرفة.',
    clubSpiritLabel: 'روح النادي',
    clubActivitiesLabel: 'ماذا يحدث داخل VYRON Club',
    teamsLabel: 'الفرق التخصصية الستة',
    teamsH2: 'ستة فرق. تخصصات مختلفة. مجتمع واحد.',
    teamsCopy:
      'يساهم كل فريق بمجال مختلف من المعرفة والنشاط، لتشكيل بيئة تقنية تعاونية داخل VYRON Club.',
    collabEyebrow: 'تعلم مشترك',
    collabCopy:
      'تقدم الفرق تخصصات وأنشطة مختلفة، لكنها تعمل ضمن بيئة واحدة تدعم التعلم والتعاون والنمو المشترك.',
    finalCultureEyebrow: 'الثقافة والمجتمع',
    finalCultureTitle1: 'هوية واثقة وهادئة.',
    finalCultureTitle2: 'طموحة دون مبالغة.',
    finalCultureP:
      'نوازن بين الطموح والبناء، والرؤية والتنفيذ، والابتكار والانضباط، والعمل الجماعي والاستقلالية، والتعلم والتجربة.',
    cultureEyebrow: '03 / ثقافتنا',
    cultureTitle: 'مساهمات مختلفة. نمو مشترك.',
    cultureP1:
      'تمتد ثقافة VYRON من رؤية المؤسس وفلسفة العمل عبر سبعة محاور مترابطة.',
    cultureFeatureEyebrow: 'فلسفة العمل',
    contactEyebrow: '04 / تواصل',
    contactCardEyebrow: 'بيانات التواصل الرسمية',
    contactCardH2a: 'الأفكار الواضحة',
    contactCardH2b: 'تبدأ بحوار واضح.',
    contactAsideEyebrow: 'موضوعات التواصل',
    contactBusiness: 'استفسارات تجارية',
    contactCollab: 'فرص تعاون محتملة',
    contactGeneral: 'تواصل عام',
    contactNote: 'لن يتم عرض نموذج قبل تهيئة قناة حقيقية لاستقبال الرسائل.',
    footerTagline: 'تقودنا الرؤية، ويبين عملنا المنظم الطريق.',
    loadingText: 'VYRON / 01',
    menuClose: 'إغلاق القائمة',
    menuOpen: 'فتح القائمة',
    navLabel: 'التنقل الرئيسي',
    langLabel: 'اختيار اللغة',
    logoAlt: 'VYRON',
    symbolAlt: 'رمز VYRON',
    teamPurposePrefix: '',
    aboutVisualLabel: 'تصور ثلاثي الأبعاد لمنظومة VYRON',
    corporateVisualLabel: 'تصور ثلاثي الأبعاد لهندسة المنتجات',
    cultureVisualLabel: 'تصور ثلاثي الأبعاد لمحاور ثقافة VYRON',
    nameField: 'الاسم الكامل',
    emailField: 'البريد الإلكتروني',
    subjectField: 'الموضوع',
    messageField: 'رسالتك',
    sendMessage: 'إرسال الرسالة',
    sending: 'جارٍ الإرسال...',
    messageSuccess: 'شكرًا لك. تم استلام رسالتك وحفظها بنجاح.',
    messageError: 'حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مرة أخرى.',
  },
} as const;
