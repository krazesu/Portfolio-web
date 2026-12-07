export interface NavItem { label: string; id: string }
export interface SkillGroup { title: string; skills: string[] }

export interface Project {
  slug: string // used for the project page route: /projects/:slug
  title: string
  summary: string
  tech: string[]
  repoUrl?: string
  liveUrl?: string
  image?: string
}

export interface TimelineItem {
  title: string
  org: string
  period: string
  description: string
}

export const profile = {
  name: 'Kriz Greg D. Urmeneta',
  role: 'Aspiring Software Engineer',
  tagline:
    'Recent Computer Engineering graduate passionate about building meaningful digital solutions, through code, curiosity, and continuous learning.',
  location: 'Makati City, Philippines',
  email: 'krizgreg.urmeneta.work@gmail.com',
  resumeUrl: '/KrizGreg_Urmeneta_Resume.pdf', 
  socials: [
    { label: 'GitHub', url: 'https://github.com/krazesu' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/kriz-greg-urmeneta' },
  ],
}

export const navItems: NavItem[] = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]

export const about = {
  paragraphs: [
    'I am a fresh graduate seeking opportunity in Software Engineering where I can contribute to meaningful projects while continuously developing my technical skills.',
    'I have university experience in using Python, C++, and Rust. Currently, I am expanding my skills in full-stack development through personal projects using HTML, JavaScript, Typescript, and Java.',
    'I have also participated in an AI Bootcamp focused on Agentic AI, Large Language Models (LLMs), and Computer Vision, further broadening my knowledge of emerging technologies. '
  ],
  facts: [
    { label: 'Based in', value: 'Makati City, PH' },
    { label: 'Experience', value: 'Computer Engg Graduate' },
    { label: 'Focus', value: 'Web apps, APIs, Backend' },
    { label: 'Status', value: 'Open to work' },
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'JavaScript',  'C', 'C++', 'Rust'],
  },
  {
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'RESTful APIs', 'JSON', 'XML'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Software Development',
    skills: [
      'Object-Oriented Programming (OOP)',
      'Data Structures and Algorithms',
      'Software Debugging',
      'API Integration',
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Visual Studio Code',
      'Postman',
      'Vercel',
    ],
  },
  {
    title: 'AI & Emerging Technologies',
    skills: [
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'Computer Vision',
      'ChatGPT',
      'Claude',
    ],
  },
]

export const projects: Project[] = [
   {
    slug: 'lora-mesh-air-quality-monitoring',
    title: 'Lora Mesh Sensor Network for Air Quality and Exposure Data in Jeepneys',
    summary: 'Developed a LoRa-based mesh sensor network to monitor PM2.5 concentrations and estimate air quality exposure inside UP-Ikot jeepneys. Implemented AODV routing and delay-tolerant store-and-forward mechanisms to improve data transmission reliability in mobile environments, with ThingSpeak integration for real-time monitoring and visualization.',
    tech: [
      'C++',
      'ESP8266',
      'LoRa',
      'AODV',
      'ThingSpeak',
      'MATLAB',
      'JavaScript',
      'HTML'
    ],
    repoUrl: 'https://github.com/krazesu/LoRa-Mesh',
    liveUrl: '',
    image: '/projects/Project_1.jpg',
  },
  {
    slug: 'pokraze-web-app',
    title: 'Pokraze – Pokédex Web App',
    summary: 'Developed a personal full-stack Pokédex web application that integrates the PokéAPI to let users search and explore Pokémon information. Built a custom backend with Node.js and Express, integrated MongoDB for data management, and implemented functionality for creating and managing custom Pokémon teams.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'PokéAPI', 'REST API'],
    repoUrl: 'https://github.com/krazesu/Pokraze-web-app',
    liveUrl: 'https://pokraze-web-app.vercel.app/',
    image: '/projects/Project_2.png',
  },
  {
  slug: 'doto',
  title: 'DoTo – Collaborative Task Management App',
  summary: 'DoTo is a collaborative project management web application currently in development, built with Java and Spring Boot. It provides workspace and task management, team collaboration, progress tracking, and real-time updates through WebSockets (STOMP), backed by PostgreSQL.',
  tech: [
    'Java',
    'Spring Boot',
    'Spring Security',
    'JWT',
    'PostgreSQL',
    'Spring Data JPA',
    'Flyway',
    'WebSocket',
    'STOMP'
  ],
  repoUrl: 'https://github.com/krazesu/DoTo',
  image: '/projects/Project_3.png',
},
]

export const experience: TimelineItem[] = [
  {
    title: 'AI Labs Intern',
    org: 'Stratpoint Technologies',
    period: 'August - September 2026',
    description:    `Participated in lectures and training in Large Language Models (LLMs),
                    Retrieval-Augmented Generation (RAG), and Computer Vision.

                    Developed AI/ML capstone prototypes applying LLMs, RAG, and computer vision
                    to practical use cases.
                    
                    Built AI-powered prototypes using Python, Streamlit/Gradio, and pre-trained AI models.`
  },
]

export const education: TimelineItem[] = [
  {
      title: 'B.S. in Computer Engineering',
      org: 'University of the Philippines Diliman',
      period: '2021 – 2026',
      description: 'Graduated Magna cum laude',
    },
    {
      title: 'High School',
      org: 'Philippine Science High School - Eastern Visayas Campus',
      period: '2015 – 2021',
      description: 'Graduated with High Honors',
    },
]

export const availability = {
  status: 'Open to work',
  headline: 'Hire me for your team',
  roles: 'Junior software engineer, backend or full-stack.',
  facts: [
    { label: 'Location', value: 'Makati City, PH' },
    { label: 'Work type', value: 'Remote or hybrid' },
    { label: 'Available', value: 'Immediately' },
  ],
}