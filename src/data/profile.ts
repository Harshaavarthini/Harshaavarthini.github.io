export const profile = {
  name: 'Harshaavarthini',
  initials: 'HV',
  role: 'Software Engineer',
  location: 'Chennai, India',
  summary:
    'Software engineer with 2 years of experience building reliable web applications, thoughtful APIs, and useful developer workflows. I turn complex problems into simple, maintainable products.',
  email: 'hello@harshaavarthini.dev',
  availability: 'Open to software engineering opportunities',
  links: {
    github: 'https://github.com/Harshaavarthini',
    linkedin: 'https://www.linkedin.com/',
    resume: '/resume.pdf',
  },
};

export const experience = [
  {
    company: 'Northstar Labs',
    role: 'Software Engineer',
    period: '2024 - Present',
    location: 'Chennai, India',
    description:
      'Build and maintain customer-facing products across the frontend and backend, working closely with design and product teams.',
    highlights: [
      'Reduced page load time by 38% by improving data fetching and introducing resilient caching.',
      'Built reusable workflow components used across 4 product areas and 12 engineering releases.',
      'Automated a manual reporting process, saving the operations team approximately 10 hours each week.',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    company: 'Brightbeam Software',
    role: 'Software Engineering Intern',
    period: '2023 - 2024',
    location: 'Remote',
    description:
      'Contributed to a B2B analytics platform during a 6-month internship, from discovery through implementation.',
    highlights: [
      'Shipped an account activity dashboard used by more than 200 active customers.',
      'Improved API response handling and added focused tests for key data workflows.',
      'Partnered with product and QA to move 8 planned improvements from design to production.',
    ],
    technologies: ['JavaScript', 'Vue', 'Python', 'REST APIs'],
  },
];

export const projects = [
  {
    number: '01',
    name: 'Project Atlas',
    category: 'Full-stack platform',
    description:
      'A collaborative workspace that helps engineering teams track decisions, dependencies, and delivery progress in one place.',
    impact: 'Cut project status preparation time from 45 minutes to under 10 minutes.',
    technologies: ['Astro', 'React', 'Supabase', 'TypeScript'],
    live: '#',
    source: 'https://github.com/Harshaavarthini',
    accent: 'blue',
  },
  {
    number: '02',
    name: 'Signal Board',
    category: 'Data dashboard',
    description:
      'An operations dashboard that brings incident metrics, team workloads, and service health into a clear daily view.',
    impact: 'Helped a sample operations team identify recurring bottlenecks 24% faster.',
    technologies: ['Next.js', 'Chart.js', 'Node.js', 'PostgreSQL'],
    live: '#',
    source: 'https://github.com/Harshaavarthini',
    accent: 'red',
  },
  {
    number: '03',
    name: 'Shelf',
    category: 'Learning platform',
    description:
      'A curated knowledge library for technical concepts, interview preparation, project notes, and spaced review.',
    impact: 'Designed as a practical revision system for more than 100 learning topics.',
    technologies: ['Astro', 'Markdown', 'TypeScript', 'GitHub Pages'],
    live: '#',
    source: 'https://github.com/Harshaavarthini',
    accent: 'gold',
  },
];

export const skills = [
  ['Frontend', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Astro'],
  ['Backend', 'Node.js', 'Python', 'REST APIs', 'PostgreSQL'],
  ['Workflow', 'Git', 'GitHub', 'Docker', 'CI/CD', 'Testing'],
];

export const learning = [
  ['01', 'System design', 'Patterns, tradeoffs, and architecture notes'],
  ['02', 'Frontend craft', 'Accessibility, rendering, state, and performance'],
  ['03', 'Backend engineering', 'APIs, databases, security, and observability'],
];
