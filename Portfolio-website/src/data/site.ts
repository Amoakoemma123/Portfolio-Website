// Personal details used across the site. Edit here once; every page updates.
export const site = {
  name: 'Emmanuel Kwame Amoako',
  url: 'https://emmanuelamoako.com',
  title: 'Emmanuel Kwame Amoako | Applied Data Science & Software Engineering',
  description:
    "Emmanuel Kwame Amoako: MSc Applied Data Science student, University of L'Aquila; First-Class BSc IT graduate (UENR); AI, ML & full-stack software engineer.",
  email: 'contact@emmanuelamoako.com',
  image: 'https://emmanuelamoako.com/assets/images/emmanuel-kwame-amoako.jpg',
  location: "L'Aquila, Italy",
  cv: '/Emmanuel-Kwame-Amoako-CV.pdf',
  shareCard: 'https://emmanuelamoako.com/share-card.png',
  formEndpoint: 'https://formspree.io/f/moqgndnj',
};

export const profiles = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/amoako-kwame-emmanuel-92b0a6225' },
  { label: 'GitHub', url: 'https://github.com/Amoakoemma123' },
  { label: 'ORCID', url: 'https://orcid.org/0009-0004-3477-6832' },
  // TODO: fill in and uncomment. They then appear in the footer, the contact page and the "sameAs" schema.
  // { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/YOUR-PROFILE' },
  // { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=YOUR-ID' },
];

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  alternateName: ['Amoako Kwame Emmanuel', 'Amoako Emmanuel Kwame'],
  url: site.url,
  image: site.image,
  email: `mailto:${site.email}`,
  jobTitle: 'Applied Data Science MSc Student & Software Engineer',
  affiliation: [
    {
      '@type': 'CollegeOrUniversity',
      name: "University of L'Aquila",
      alternateName: ['UNIVAQ', "Università degli Studi dell'Aquila"],
      url: 'https://www.univaq.it',
    },
    {
      '@type': 'CollegeOrUniversity',
      name: 'University of Energy and Natural Resources',
      alternateName: 'UENR',
      url: 'https://uenr.edu.gh',
    },
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Energy and Natural Resources' },
  knowsAbout: [
    'Applied Data Science',
    'Machine Learning',
    'Explainable AI',
    'Cybersecurity',
    'Intrusion Detection Systems',
    'Software Engineering',
  ],
  sameAs: profiles.map((p) => p.url),
};

export const education = [
  { title: 'MSc Applied Data Science', when: '2026 – present', where: "University of L'Aquila (Università degli Studi dell'Aquila), Italy", points: [] },
  { title: 'BSc Information Technology, First Class Honours', when: '2021 – 2025', where: 'University of Energy and Natural Resources, Sunyani, Ghana', points: ['CGPA 3.78 / 4.0'] },
  { title: 'Senior High School', when: '2017 – 2020', where: 'Osei Tutu Senior High School, Akropong-Ashanti, Ghana', points: [] },
  { title: 'Junior High School', when: 'Completed 2017', where: 'Pael Preparatory School, Dormaa-Ahenkro, Ghana', points: [] },
];

export const work = [
  {
    title: 'Penetration Tester', when: '2024 – present', where: 'Techretainer LLC',
    points: [
      'Assess networks, systems and software for vulnerabilities on client engagements.',
      'Carry out penetration tests and deliver detailed security reports.',
      'Advise organisations on security and on fixing what the tests find.',
      'Contribute to web applications as part of the software development team.',
    ],
  },
  {
    title: 'IT Support Intern', when: '2023', where: 'Presbyterian Hospital, Dormaa-Ahenkro',
    points: [
      'Maintained the network and PCs across several hospital departments.',
      'Helped the emergency unit set up digital workflows.',
      'Diagnosed system issues and improved internal communication.',
    ],
  },
];

export const recognition = [
  { result: '2nd place', what: 'ITDS Hackathon 2024', detail: 'Rice Disease Detection App' },
  { result: '3rd place', what: 'Ghana Digital Innovations Week, Bono East 2025', detail: 'Ideation challenge, AgroPulse smart agriculture platform' },
  { result: 'Top 5 of 50', what: 'Tekyerema Pa Hackathon 2025', detail: 'Team Yadah, speech app for Ghanaian languages' },
  { result: 'Top 12%', what: 'TryHackMe', detail: 'Global ranking; bug bounty rank 202' },
];

export const skills = [
  { area: 'Machine learning', items: 'Python, TensorFlow, PyTorch, OpenCV, CNNs, explainability with SHAP and LIME' },
  { area: 'Security', items: 'Penetration testing, vulnerability assessment, incident response, firewalls, IDPS, VPNs, access control' },
  { area: 'Standards', items: 'NIST Cybersecurity Framework, ISO/IEC 27001, HIPAA, PCI DSS' },
  { area: 'Software', items: 'Flutter and Dart, TypeScript, JavaScript, React, Next.js, HTML and CSS, Java, C++, C#, SQL, Firebase, REST APIs, Git, Bash' },
];

export const certificates = [
  'Simplilearn SkillUp: Blockchain Developer Training, Introduction to Cloud Computing, AI Beginner Guide',
  'Ethical hacking and cybersecurity: TryHackMe and HackTheBox badges',
  'Networking: Cisco badges',
];

export const talks = [
  {
    title: "How Serious Is Ghana About TVET? A Natural Language Processing and Text Mining Analysis of Ghana's Budget Statements",
    where: 'International Conference on Education and Humanities (ICEH 2026), University of Skills Training and Entrepreneurial Development, Ghana',
    when: 'May 2026',
  },
];

export const languages = 'English (fluent), Twi (native)';

// The four figures under the home page introduction.
export const stats = [
  { value: '3.78 / 4.0', label: 'CGPA', detail: 'First Class Honours, BSc IT' },
  { value: 'Top 5 of 50', label: 'Tɛkyerɛma Pa Hackathon 2025', detail: 'Speech app for Ghanaian languages' },
  { value: '2nd place', label: 'ITDS Hackathon 2024', detail: 'Rice disease detection app' },
  { value: 'Top 12%', label: 'TryHackMe', detail: 'Global ranking in cybersecurity' },
];

export const toolbelt = ['Python', 'PyTorch', 'TensorFlow', 'SHAP', 'LIME', 'OpenCV', 'MediaPipe', 'TypeScript', 'React', 'Next.js', 'Flutter', 'Dart', 'Node.js', 'C#', 'SQL', 'Firebase', 'FastAPI', 'Git', 'Penetration testing', 'NIST', 'ISO 27001'];
