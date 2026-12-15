export const profile = {
  name: 'Waseem Akram',
  initials: 'WA',
  portrait: '/portrait.jpg', // Place your photo at public/portrait.jpg.
  resumeDownloadUrl: 'https://drive.google.com/drive/folders/1EyCnJAMy1ynMVtDAuHYiwZ1_O6TTN1Bv?usp=sharing',
  roles: ['Generative AI Engineer', 'AI Automation', 'AI Product Engineer'],
  location: 'Lahore, Pakistan',
  email: 'waseemakram.jpb@gmail.com',
  phone: '+92 313 7162138',
  summary: 'I design and develop AI-powered products and business systems, from Python backends and retrieval pipelines to conversational interfaces and workflow automation. My work includes locally hosted language models, multi-agent systems, and cloud deployment.',
}

export const mediumUsername = 'waseemakdev'
export const mediumProfileUrl = `https://medium.com/@${mediumUsername}`
export const youtubeUrl = 'https://www.youtube.com/@waseemdev_ai'
export const youtubeChannelId = 'UCVMP8UBb4Ux3nxxSlh0hrWQ'
export const instagramUsername = 'waseemdev_ai'

export const descriptions = {
  site: 'Waseem Akram, AI Engineer in Lahore, Pakistan. Explore projects in generative AI, retrieval-augmented generation, automation, and application development.',
  aboutProjects: 'My projects include a lead qualification system for a Canadian real estate brokerage, an AI platform for small businesses, and a VS Code assistant that runs on local models.',
  aboutWritingHeading: 'Field Notes on Building Software',
  aboutVideosHeading: 'See the Work in Action',
  portfolio: 'Client work and personal projects across AI automation, language models, computer vision, and mobile development.',
  blog: 'Articles on software development, Flutter, and building applications.',
  contact: 'Tell me about the role you’re hiring for or the project you have in mind.',
}

export const capabilities = [
  { icon: '✦', title: 'Generative AI & RAG', description: 'Build assistants that retrieve relevant information from company documents and use it to answer questions.' },
  { icon: '⇄', title: 'AI Agents & Automation', description: 'Connect chat, voice, and business tools to qualify leads and handle recurring tasks.' },
  { icon: '⌘', title: 'Python & Backend Engineering', description: 'Develop APIs and deploy AI services using FastAPI, cloud infrastructure, and locally hosted models.' },
  { icon: '◎', title: 'Machine Learning & Computer Vision', description: 'Train and deploy image classifiers and integrate predictions into applications.' },
]

export const contactOptions = [
  { id: 'employer', label: 'Employer', title: 'For employers', text: 'Share the role, team, and what you’re looking for.', subject: 'Hiring inquiry', action: 'Discuss a role', topic: 'Role title', placeholder: 'e.g. AI Engineer' },
  { id: 'client', label: 'Client', title: 'For clients', text: 'Share your project goals, timeline, and scope.', subject: 'Project inquiry', action: 'Discuss a project', topic: 'Project name', placeholder: 'e.g. AI support assistant' },
] as const

export const education = {
  school: 'University of Central Punjab',
  period: 'March 2019 – February 2023',
  degree: 'Bachelor of Science in Computer Science',
  coursework: 'Coursework included artificial intelligence, programming for big data, data structures and algorithms, object-oriented programming, and operating systems.',
}

export const socialLinks = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/waseem-dev/' },
  { label: 'GitHub', url: 'https://github.com/waseemakdev' },
  { label: 'YouTube', url: youtubeUrl },
] as const

export const skills = [
  { title: 'AI architecture', tools: 'Scalable system design, modular architecture, RAG pipelines, LLM orchestration, workflow automation' },
  { title: 'LLMs and generative AI', tools: 'OpenAI GPT, Anthropic Claude, Google Gemini, Ollama, Hugging Face, diffusion models, Hermes Agent' },
  { title: 'Local LLM engineering', tools: 'Open-source model deployment, local inference, document retrieval, self-hosted AI' },
  { title: 'AI frameworks', tools: 'LangChain, LangGraph, LangFlow, prompt engineering, multi-agent frameworks' },
  { title: 'Machine learning and computer vision', tools: 'CNNs, TensorFlow, Keras, deep learning, OpenCV, image classification' },
  { title: 'Python and data processing', tools: 'Python, FastAPI, NumPy, Pandas, Matplotlib' },
  { title: 'Vector databases and search', tools: 'Pinecone, pgvector, Weaviate, Elasticsearch' },
  { title: 'Voice and conversational AI', tools: 'Deepgram STT, ElevenLabs TTS, Cartesia TTS, Twilio SIP, Vapi' },
  { title: 'Cloud and automation', tools: 'Google Cloud Platform, Supabase Edge Functions, n8n, Make.com, Apify' },
  { title: 'Application development', tools: 'Flutter, Dart, REST APIs, OAuth 2.0, Git, GitHub, VS Code Extension API' },
]

export const experience = [
  {
    company: 'Solutions Soft',
    role: 'AI Developer',
    period: 'December 2025 – May 2026',
    description: 'AI engineer focused on building retrieval-augmented generation solutions that connect large language models to business data.',
    highlights: [
      'Developed RAG pipelines using LangChain, LangGraph and pgvector to answer questions from internal business documents.',
      'Built document ingestion, chunking and embedding workflows for PDFs, text files and knowledge-base content.',
      'Integrated LLMs such as OpenAI GPT and Anthropic Claude into business applications through FastAPI REST APIs.',
      'Improved answer relevance through prompt engineering, chunk-size tuning and metadata filtering.',
    ],
  },
  { company: 'Solutions Soft', role: 'Flutter Developer', period: 'January 2025 – November 2025', description: 'Built cross-platform Android and iOS features in Flutter, integrated REST APIs, and implemented state management for responsive, maintainable apps.' },
  { company: 'Tech Soft', role: 'Flutter Developer', period: 'April 2024 – May 2024', description: 'Developed responsive Flutter interfaces and integrated REST APIs and state management for cross-platform mobile apps.' },
]

type Project = {
  title: string
  context: string
  description: string
  technologies: string[]
  results?: string[]
  link?: { label: string; url: string }
}

export const projects: Project[] = [
  {
    title: 'AI-Powered Lead Generation & Property Intelligence',
    context: 'Sunny Gawri · Canadian real estate brokerage',
    description: 'Connected a real estate website, WhatsApp chatbot, and AI voice agents to capture and qualify leads and answer property inquiries. Built a retrieval pipeline that combines historical and live property data, stores insights, and generates daily market newsletters.',
    technologies: ['RAG', 'WhatsApp', 'AI voice agents'],
  },
  {
    title: 'Aura AI Business Suite',
    context: 'AI platform for small and midsize businesses',
    description: 'Built a platform for content generation, social media management, customer engagement, and analytics. Added a no-code chatbot builder backed by a knowledge base and integrated streaming AI responses and the Facebook Pages API.',
    technologies: ['GPT-4o', 'GPT-4.1', 'o4-mini', 'Supabase Edge Functions', 'OAuth 2.0'],
    results: ['60% lower infrastructure costs', 'Sub-200 ms response latency', 'Weekly content creation reduced from 4 hours to 30 minutes'],
    link: { label: 'View live demo', url: 'https://ask-ai-aura.netlify.app/' },
  },
  {
    title: 'AI-Powered VS Code Personal Coding Assistant',
    context: 'Personal project',
    description: 'Developed a VS Code extension that uses locally hosted open-source models and explores retrieval from personal and project documents for private, context-aware coding assistance.',
    technologies: ['Ollama', 'Local LLMs', 'VS Code Extension API'],
  },
  {
    title: 'Potato Plant Disease Identification Using CNN',
    context: 'Final-year project',
    description: 'Trained an image classifier on more than 10,000 labeled plant images. Deployed the model with FastAPI on Google Cloud and connected it to a Flutter app for real-time disease detection.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'FastAPI', 'Google Cloud', 'Flutter'],
    results: ['95% classification accuracy'],
    link: { label: 'View on GitHub', url: 'https://github.com/AeBilal/disease-identification' },
  },
  {
    title: 'Ask AI Aura',
    context: 'AI chatbot and art generator',
    description: 'Built a Flutter app that uses OpenAI APIs for conversation and image generation, with support for in-app purchases.',
    technologies: ['Flutter', 'OpenAI APIs'],
    link: { label: 'View on Google Play', url: 'https://play.google.com/store/apps/details?id=com.massivetech.askauraai.ask_ai_aura' },
  },
  {
    title: 'Lary Foisy Mobile Application',
    context: 'Karate Sherbrooke · Canada',
    description: 'Enhanced Android and iOS karate training apps with instructor-managed video uploads and remote practice scheduling through REST APIs.',
    technologies: ['Android', 'iOS', 'REST APIs'],
    results: ['30% increase in user engagement'],
    link: { label: 'View on GitHub', url: 'https://github.com/waseemakdev/lairy_foisy_flutter' },
  },
]
