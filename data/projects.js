export const projects = [
 
  {
    slug: 'pocket-doc',
    title: 'Pocket Doc — Quantized Summarizer + Quiz Generator',
    description: 'A web app  that uses quantized AI models to generate concise document summaries and create interactive quizzes, optimized for offline use and low-latency performance.',
    techStack: [
      'React ',
      'TypeScript',
      'Python',
      'PyTorch',
      'Quantized Models (GGML)',
      'FastAPI',
      'SQLite',
      'AWS S3',

    ],
    images: [
      '/images/projects/pocketdoc-1.jpg',
      '/images/projects/pocketdoc-2.jpg',
      '/images/projects/pocketdoc-3.jpg'
    ],
    features: [
      'On-device document summarization using quantized models',
      'Automatic quiz generation from document content',
      'Offline-first architecture with local model inference',
      'Support for multiple document formats (PDF, DOCX, TXT)',
      'Spaced repetition algorithm for quiz learning',
      'Progress tracking and analytics dashboard'
    ],
    challenges: [
      'Optimizing model size for mobile devices without losing accuracy',
      'Implementing efficient quantization techniques',
      'Managing memory constraints on mobile devices',
      'Balancing model performance with app responsiveness'
    ],
    learnings: [
      'Deep dive into model quantization and optimization',
      'Learned AI deployment strategies',
      'Gained expertise in on-device ML inference',
      'Improved understanding of memory management in mobile apps'
    ],
    links: {
      github: 'https://github.com/CTZNpk/PocketDoc',
      demo: 'https://pocketdoc.app'
    }
  },

  {
    slug: 'medicare-app',
    title: 'Medicare App',
    description: 'A healthcare mobile application that helps users manage their Medicare benefits, find healthcare providers, schedule appointments, and track medical expenses with HIPAA-compliant security.',
    techStack: [
      'Flutter',
      'Dart',
      'Firebase',
      'Stripe',
      'Expo'
    ],
    images: [
      '/images/projects/medicare-1.jpg',
      '/images/projects/medicare-2.jpg',
      '/images/projects/medicare-3.jpg'
    ],
    features: [
      'Secure patient data management with HIPAA compliance',
      'Provider search and filtering with location-based results',
      'Appointment scheduling and reminders',
      'Medical expense tracking and reimbursement claims',
      'Digital insurance card and benefit information',
      'Push notifications for important updates'
    ],
    challenges: [
      'Implementing HIPAA-compliant security measures',
      'Integrating with multiple healthcare provider APIs',
      'Handling sensitive health data with proper encryption',
      'Creating user-friendly interface for complex healthcare workflows'
    ],
    learnings: [
      'Gained deep understanding of HIPAA compliance requirements',
      'Learned healthcare industry standards and regulations',
      'Improved security practices for sensitive data handling',
      'Enhanced skills in healthcare technology integration'
    ],
    links: {
      github: 'https://github.com/ausafgill/MEDICARE',
      demo: 'https://medicare-app-demo.vercel.app'
    }
  },
  {
    slug: 'ai-newsletter-generator',
    title: 'AI Newsletter Generator',
    description: 'An automated newsletter creation platform that uses AI to curate, summarize, and format content from multiple sources into beautiful, personalized newsletters.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Gemini API',
      'LangChain',
      'React Email',
      'PostgreSQL',
      'Streamlit',
  
    ],
    images: [
      '/images/projects/newsletter-1.jpg',
      '/images/projects/newsletter-2.jpg',
      '/images/projects/newsletter-3.jpg'
    ],
    features: [
      'AI-powered content curation from multiple RSS feeds and sources',
      'Automatic summarization and personalization',
      'Beautiful email templates with responsive design',
      'Scheduled newsletter delivery',
      'Subscriber management and analytics',
      'A/B testing for subject lines and content'
    ],
    challenges: [
      'Ensuring content quality and relevance across diverse sources',
      'Managing API rate limits and costs at scale',
      'Creating engaging email templates that work across email clients',
      'Balancing automation with editorial control'
    ],
    learnings: [
      'Learned advanced prompt engineering for content generation',
      'Gained expertise in email deliverability and best practices',
      'Improved skills in content aggregation and processing',
      'Enhanced understanding of newsletter marketing strategies'
    ],
    links: {
      github: 'https://github.com/ausafgill/LANGCHAIN-PROJECTS/tree/master/Newsletter',
      demo: 'https://newsletter-generator.vercel.app'
    }
  },
  {
    slug: "fairsplit-app",
    title: "FairSplit – Bill Splitting & Expense Sharing App",
    description:
      "A modern expense-sharing application that helps groups split bills, track balances, settle dues, and manage shared expenses effortlessly.",
    techStack: ["Flutter", "Supabase", "PostgreSQL", "GoRouter", "Riverpod", "GetIt", "Stripe API"],
    images: [
      "/projects/fairsplit-1.jpg",
      "/projects/fairsplit-2.jpg",
      "/projects/fairsplit-3.jpg",
    ],
    features: [
      "Create groups for trips, events, or shared households",
      "Add expenses with attachments and smart split options",
      "Real-time balance updates using Supabase subscriptions",
      "Split equally or by custom percentages/shares",
      "Track who owes whom with intelligent settlement suggestions",
      "Secure authentication and role-based access",
    ],
    challenges: [
      "Implementing real-time syncing for group expenses",
      "Designing a clear UX for complex multi-party calculations",
      "Ensuring data consistency across multiple clients",
      "Handling offline scenarios and eventual data reconciliation",
    ],
    learnings: [
      "Gained hands-on experience with Supabase real-time features",
      "Learned advanced state management with Riverpod",
      "Improved skills in building scalable and modular Flutter architecture",
      "Understood best practices for financial data accuracy and validation",
    ],
    links: {
      github: "https://github.com/SaadAkram200/fairsplit",
      demo: "https://fairsplit-demo.com",
    },
  },
  {
    slug: "pitchgauge-ai-chatbot",
    title: "PitchGauge AI Chatbot POC",
    description:
      "An AI-powered chatbot integrated into the PitchGauge platform to assist users with roofing measurements, app navigation, and general support through natural language understanding.",
    techStack: ["React Native", "AWS", "OpenAI API", "Firebase Auth", "Node.js", "LiveKit"],
    images: [
      "/projects/pitchgauge-1.jpg",
      "/projects/pitchgauge-2.jpg",
      "/projects/pitchgauge-3.jpg",
    ],
    features: [
      "AI-driven conversational assistant using OpenAI",
      "Handles roofing measurement queries and app-related questions",
      "Secure authentication flow integrated with PitchGauge platform",
      "Context-aware responses with prompt optimization",
      "Error handling for invalid queries with graceful fallback responses",
      "Event logging and analytics for conversation tracking",
    ],
    challenges: [
      "Ensuring accurate AI responses for domain-specific roofing queries",
      "Designing a robust UAT flow for chatbot interaction scenarios",
      "Managing authentication & protected routes during chatbot usage",
      "Building an efficient prompt structure to reduce hallucinations",
    ],
    learnings: [
      "Improved understanding of prompt engineering and LLM fine-tuning",
      "Gained experience in designing AI-assisted workflows inside mobile apps",
      "Learned to structure UAT scripts for AI-based products",
      "Understood key considerations for accuracy, reliability, and fallback logic in AI chatbots",
    ],
    links: {
      github: "https://github.com/bilalproship/pitch-gauge/tree/develop",
      demo: "https://pitchgauge-ai-demo.com",
    },
  },
  {
    slug: "neurosentry",
    title: "NeuroSentry – Mental Health Well-Being App",
    description:
      "A cross-platform mental health support app that allows users to track their mood, share posts, connect with consultants, and access personalized guidance to improve emotional well-being.",
    techStack: ["Flutter", "Dart", "Firebase", "Firestore", "Authentication", "Provider"],
    images: [
      "/projects/neurosentry-1.jpg",
      "/projects/neurosentry-2.jpg",
      "/projects/neurosentry-3.jpg",
    ],
    features: [
      "Mood evaluation through guided questionnaires",
      "Personalized emotional insights and recommendations",
      "User feed with posts, sharing, and interaction",
      "Consultant connection system for mental-health guidance",
      "User authentication and secure profile management",
      "Cross-platform support (iOS, Android, Web, Desktop)",
    ],
    challenges: [
      "Designing mood-evaluation logic that feels natural and helpful",
      "Ensuring a safe and secure environment for mental-health content",
      "Structuring multi-platform Flutter codebases cleanly",
      "Implementing consultant–user communication workflows",
    ],
    learnings: [
      "Deepened understanding of cross-platform Flutter architecture",
      "Gained experience designing mental-health user journeys",
      "Improved skill in building scalable Firestore data models",
      "Learned to develop user-friendly mood evaluation and tracking flows",
    ],
    links: {
      github: "https://github.com/ausafgill/NeuroSentry",
      demo: "https://neurosentry-demo.com",
    },
  }
  
  
  
]

export function getProjectBySlug(slug) {
  return projects.find(project => project.slug === slug)
}

export function getAllProjectSlugs() {
  return projects.map(project => project.slug)
}
