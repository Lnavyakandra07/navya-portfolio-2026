export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  timeline: string;
  grade: string;
  activities?: string;
  description: string;
  skills: string[];
  additionalSkillsNote?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  filterKey: 'programming' | 'ai' | 'hardware' | 'tools';
  summary: string;
  items: {
    name: string;
    source: string;
  }[];
}

export interface ProjectEntry {
  id: 'attendance-tracker' | '2d-graphics-editor';
  title: string;
  timeline: string;
  association: string;
  summary: string;
  fullDetails: string[];
  techStack: string[];
  githubRepoLabel?: string;
  githubUrl: string;
  isRepoPlaceholder: boolean;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  recipientName?: string;
  details: string;
  credentialsList?: string[];
}

export const PROFILE = {
  fullName: 'L Navya Kandra',
  bannerSubtitle: 'Artificial Intelligence | Machine Learning | Computer Science & Engineering Student',
  headline:
    'B.Tech CSE (AI & ML) Student at REVA University | Python & C Programming | Aspiring AI/ML Professional',
  university: 'REVA University',
  location: 'Greater Bengaluru Area',
  email: 'navyakandra@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/l-navya-kandra-b0821b384',
  githubUrl: 'https://github.com/Lnavyakandra07',
  githubHandle: 'Lnavyakandra07',
  connections: '362',
  followers: '368',
  cgpa: '8.88',
  aboutParagraphs: [
    'I am a second-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru, with a current CGPA of 8.88.',
    'I am passionate about technology, continuous learning, and exploring how software and artificial intelligence apply to real-world problem solving. Through academic coursework, Portfolio Building at REVA University, and practical C and Python exercises, I focus on understanding logic, breaking down problems, and building structured solutions.',
  ],
  languages: ['English', 'Hindi'],
  languagesNote: '2 of 3 listed languages visible in LinkedIn PDF export',
};

export const KEY_HIGHLIGHTS = [
  {
    value: '8.88',
    label: 'Current B.Tech CGPA',
    context: 'REVA University, Bengaluru',
  },
  {
    value: '4',
    label: 'Licenses & Certifications',
    context: 'Udemy & IBM verified credentials',
  },
  {
    value: '5',
    label: 'LinkedIn Projects',
    context: '2 expanded in exported profile',
  },
  {
    value: '8',
    label: 'Listed Profile Skills',
    context: 'Programming, AI/ML & Teamwork',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'reva-university',
    institution: 'REVA University',
    degree:
      'Bachelor of Technology - BTech, Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    timeline: 'Sep 2025 – Sep 2026',
    grade: '8.88 CGPA',
    description:
      'Pursuing undergraduate studies in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning.',
    skills: ['Python (Programming Language)', 'Problem Solving'],
    additionalSkillsNote: '+1 additional skill listed on LinkedIn',
  },
  {
    id: 'global-public-school',
    institution: 'Global Public School',
    degree:
      'School, 12th-Science (Physics, Chemistry, Mathematics, Artificial Intelligence, Physical Education)',
    timeline: 'Jun 2020 – Mar 2025',
    grade: 'A2',
    activities: 'Volleyball',
    description:
      'Completed Grade 12 under the CBSE curriculum with Physics, Chemistry, Mathematics, and Artificial Intelligence.',
    skills: ['Python (Programming Language)', 'Problem Solving'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming-languages',
    category: 'Programming Languages',
    filterKey: 'programming',
    summary: 'Core languages applied across coursework, data structures, and graphics projects.',
    items: [
      { name: 'Python (Programming Language)', source: 'Education, Udemy & IBM Certifications' },
      { name: 'C (Programming Language)', source: 'Headline & 2D Graphics Editor Project' },
    ],
  },
  {
    id: 'ai-ml-concepts',
    category: 'AI / ML & Core Concepts',
    filterKey: 'ai',
    summary: 'Undergraduate specialization and foundational computer science principles.',
    items: [
      { name: 'Artificial Intelligence', source: 'B.Tech Specialization & CBSE Grade 12' },
      { name: 'Machine Learning', source: 'B.Tech CSE (AI & ML) Curriculum' },
      { name: 'Data Structures & Algorithms', source: 'Udemy Python DSA Certification' },
      { name: 'Python for Data Science', source: 'IBM Certification' },
      { name: 'Data Analysis Using Python', source: 'IBM Certification' },
      { name: 'Problem Solving', source: 'REVA University & Global Public School' },
    ],
  },
  {
    id: 'hardware-app-prototyping',
    category: 'App & Hardware Prototyping',
    filterKey: 'hardware',
    summary: 'Mobile interface and embedded hardware tools used in capstone engineering.',
    items: [
      { name: 'MIT App Inventor', source: 'Student Attendance Tracker Capstone' },
      { name: 'Arduino UNO', source: 'Student Attendance Tracker Capstone' },
      { name: 'RFID Integration', source: 'Student Attendance Tracker Capstone' },
    ],
  },
  {
    id: 'tools-collaboration',
    category: 'Platforms, Tools & Collaboration',
    filterKey: 'tools',
    summary: 'Development environments, productivity tools, and interpersonal strengths from LinkedIn.',
    items: [
      { name: 'GitHub', source: 'Connected App & Featured Profile' },
      { name: 'Replit', source: 'Connected App' },
      { name: 'Copilot', source: 'Connected App' },
      { name: 'Adobe Express', source: 'Connected App' },
      { name: 'Wispr Flow', source: 'Connected App' },
      { name: 'Collaboration Solutions', source: 'LinkedIn Skills Section' },
      { name: 'Teamwork', source: 'LinkedIn Skills Section' },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'attendance-tracker',
    title: 'STUDENT ATTENDANCE TRACKER',
    timeline: 'Mar 2024 – Nov 2024',
    association: 'Associated with Global Public School',
    summary:
      'Built collaboratively with teammates for the CBSE Grade 12 AI Capstone Project using MIT App Inventor, Arduino UNO, and RFID.',
    fullDetails: [
      'Developed as a collaborative team project for the CBSE Grade 12 Artificial Intelligence Capstone.',
      'Combines RFID hardware scanning with an Arduino UNO microcontroller to capture student attendance events.',
      'Pairs embedded hardware input with a custom mobile interface built using MIT App Inventor.',
    ],
    techStack: ['MIT App Inventor', 'Arduino UNO', 'RFID', 'Artificial Intelligence'],
    githubUrl: 'https://github.com/Lnavyakandra07',
    isRepoPlaceholder: true,
  },
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor',
    timeline: 'Academic Coursework',
    association: 'Academic C Programming Project',
    summary:
      'Developed a 2D Graphics Editor as part of an academic C programming coursework mini-project.',
    fullDetails: [
      'Created as an academic mini-project focused on strengthening C programming logic and modular design.',
      'Referenced on LinkedIn via GitHub repository card Lnavyakandra07/ACP-MiniProject.',
      'Reinforces low-level algorithmic thinking and structured problem decomposition.',
    ],
    techStack: ['C (Programming Language)'],
    githubRepoLabel: 'Lnavyakandra07/ACP-MiniProject',
    githubUrl: 'https://github.com/Lnavyakandra07',
    isRepoPlaceholder: false,
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'udemy-dsa-python',
    title: 'Udemy certified Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    issuedDate: 'Nov 2026',
    recipientName: 'Navya Kandra',
    details: 'The Complete Data Structures and Algorithms Course in Python.',
  },
  {
    id: 'ibm-certifications',
    title: 'IBM Certifications',
    issuer: 'IBM',
    issuedDate: 'Apr 2026',
    recipientName: 'Lakshmi Navya Kandra',
    details: 'Two verified IBM Python credentials shown on the LinkedIn profile export:',
    credentialsList: ['Python for Data Science', 'Data Analysis Using Python'],
  },
];

export const ACHIEVEMENTS_AND_ACTIVITY = [
  {
    title: '8.88 CGPA Academic Standing',
    context: 'REVA University · B.Tech CSE (AI & ML)',
    detail: 'Maintaining strong academic performance in second-year undergraduate AI & ML engineering studies.',
  },
  {
    title: 'Grade A2 in CBSE 12th Science',
    context: 'Global Public School · Mar 2025',
    detail: 'Completed CBSE Physics, Chemistry, Mathematics, Artificial Intelligence, and Physical Education.',
  },
  {
    title: 'Volleyball — School Athletics',
    context: 'Global Public School · Activities & Societies',
    detail: 'Active participation in school volleyball alongside Science and AI capstone coursework.',
  },
  {
    title: 'Portfolio Building & Programming Fundamentals',
    context: 'REVA University Curriculum & LinkedIn Activity',
    detail:
      'Documenting growth in C and Python logic, problem decomposition, and professional portfolio presentation.',
  },
];
