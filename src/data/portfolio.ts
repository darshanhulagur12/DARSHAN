// ============================================================
// Portfolio data — edit this file to update content.
// ============================================================

export const personal = {
  name: 'Darshan Hulagur',
  firstName: 'DARSHAN',
  lastName: 'HULAGUR.',
  title: 'Computer Science Engineering Student',
  tagline: 'Aspiring Software Developer',
  location: 'Shimoga, Karnataka, India',
  email: 'darshanmhulagur@gmail.com',
  phone: '+91 9538812498',
  github: 'https://github.com/darshanhulagur12',
  githubHandle: 'darshanhulagur12',
  linkedin: 'https://www.linkedin.com/in/darshan-hulagur-40405538',
  resumeUrl: '/documents/Darshan_Hulagur_Resume.pdf',
  resumeFilename: 'Darshan_Hulagur_Resume.pdf',
  heroHeadline: 'I build software projects and explore practical applications of technology.',
  heroSubtext:
    'Currently pursuing Computer Science Engineering, developing programming skills and building projects across software development and artificial intelligence.',
  about: [
    'I am a first-year Computer Science Engineering student at PES Institute of Technology and Management, Shimoga, affiliated with Visvesvaraya Technological University. I started my degree in August 2025 with a current CGPA of 7.50.',
    'My interest in technology began with a curiosity about how software is designed and built. Since then, I have been learning Java, C, and Python while strengthening my understanding of core computer science fundamentals like data structures, algorithms, and object-oriented programming.',
    'I am particularly drawn to artificial intelligence and machine learning. I find the idea of building systems that can learn from data compelling, and I am actively exploring how these concepts work in practice through coursework and independent projects.',
    'I believe the best way to improve is by building things. Projects like WeatherGPT and ForensiX-AI gave me hands-on experience working with real problems and pushed me to understand how different technologies fit together. I continue to participate in hackathons and technical activities to grow my skills.',
  ],
} as const

export const education = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science and Engineering',
    institution: 'PES Institute of Technology and Management',
    university: 'Visvesvaraya Technological University (VTU)',
    location: 'Shimoga, Karnataka',
    period: 'Aug 2025 – Jun 2029 (Expected)',
    cgpa: '7.50',
  },
] as const

export const skills = {
  programming: ['Java', 'C', 'Python'],
  computerScience: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Problem Solving',
  ],
  tools: ['Git', 'GitHub', 'VS Code'],
  areasOfInterest: [
    'Artificial Intelligence',
    'Machine Learning',
    'Software Development',
  ],
} as const

export interface Project {
  id: string
  number: string
  name: string
  tagline: string
  problem: string
  approach: string
  stack: string[]
  contribution: string
  githubUrl: string
  liveUrl?: string
  // Replace with actual screenshot paths relative to /public once available
  screenshot?: string
}

export const projects: Project[] = [
  {
    id: 'weathergpt',
    number: '01',
    name: 'WeatherGPT',
    tagline: 'Conversational AI for weather forecasting, alerts and climate information.',
    problem:
      'Existing weather tools present raw data with no conversational interface. Users cannot ask natural-language questions about forecasts, climate trends, or emergency alerts.',
    approach:
      'Built a conversational AI layer over real-time weather data using large language models combined with retrieval-augmented generation. The system interprets user queries, fetches relevant forecast data, and returns natural-language responses with accuracy and context.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'LLM', 'RAG'],
    contribution:
      'Designed and implemented the full pipeline: API integration, retrieval logic, LLM prompt engineering, and backend service.',
    githubUrl: 'https://github.com/darshanhulagur12',
    // liveUrl: '', // Add when available
    // screenshot: '/screenshots/weathergpt.png', // Add when available
  },
  {
    id: 'forensix-ai',
    number: '02',
    name: 'ForensiX-AI',
    tagline: 'AI-assisted digital forensics and data recovery.',
    problem:
      'Digital forensics is a time-intensive, specialist process. Identifying artefacts, recovering deleted data, and surfacing relevant evidence typically requires deep expertise and significant manual effort.',
    approach:
      'Developed an AI-assisted tool that automates evidence extraction and pattern recognition across digital storage artefacts. The system applies machine learning techniques to surface anomalies and assist investigators in prioritising findings.',
    stack: ['Python', 'Machine Learning', 'AI'],
    contribution:
      'Led the architecture and implementation of the AI analysis pipeline and built the evidence extraction modules.',
    githubUrl: 'https://github.com/darshanhulagur12',
    // liveUrl: '', // Add when available
    // screenshot: '/screenshots/forensix.png', // Add when available
  },
]

export const certifications = [
  {
    id: 'nptel-java',
    name: 'Programming in Java',
    issuer: 'NPTEL',
    year: '2025',
    certificateImage: '/images/java-certificate.jpg',
    // credentialUrl: '', // Add NPTEL credential URL when available
  },
]

export const achievements = [
  'Participated in technical and hackathon activities.',
  'Practising programming and problem-solving through coding platforms.',
  'Actively improving technical knowledge through continuous learning.',
]
