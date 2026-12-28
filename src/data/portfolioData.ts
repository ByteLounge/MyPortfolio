export const PORTFOLIO = {
  person: {
    name: 'Yash Sanikop',
    title: 'Computer Science & Engineering Student',
    location: 'Goa, India',
    // GitHub avatar is public and avoids relying on LinkedIn scraping.
    avatarUrl: 'https://github.com/ByteLounge.png?size=220',
    about:
      'I am a Computer Science and Engineering undergraduate passionate about building intelligent, scalable, and meaningful technology solutions that solve real-world problems. Over time, I have developed 20+ projects across software development, AI, robotics, cybersecurity, IoT, and full-stack systems, with a strong focus on combining technical depth with practical usability.',
    tagline: 'Building intelligent systems, immersive interfaces, and scalable software.',
    cvCtaLabel: 'Download CV',
    contactCtaLabel: 'Contact Me',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/yashsanikop/',
    github: 'https://github.com/ByteLounge',
    instagram: 'https://www.instagram.com/sanikopyash/',
    blogspot: 'https://adreamersbook.blogspot.com',
    queenstownLabs: 'https://queenstown-labs-web.vercel.app',
  },
  urls: {
    cvDownload: 'https://drive.google.com/file/d/1NBCYPqYYMLwxNA6lS90p-EuNiqXYeGP8/view?usp=drive_link',
    certifications:
      'https://www.linkedin.com/in/yashsanikop/details/certifications/',
    latestProject: 'https://github.com/ByteLounge/Inventory-Management-System',
    moreProjects: 'https://github.com/ByteLounge?tab=repositories',
  },
  experience: [
    {
      dates: 'Dec 2026 - Present',
      title: 'Co-Founder - Queenstown Labs',
      logo: '/images/queenstown.png',
      company: 'Queenstown Labs',
      description:
        'Co-founded Queenstown Labs, a software studio delivering custom web and mobile applications, AI-powered automation, software architecture, API integrations, and technology consulting for businesses and startups in India and international markets.',
    },
    {
      dates: 'Nov 2026 - Present',
      title: 'Intern - Canyon Entertainment Group',
      logo: '/images/canyon.png',
      company: 'Canyon Entertainment Group',
      description:
        'Remote internship supporting engineering and digital initiatives at Canyon Entertainment Group (Canada).',
    },
    {
      dates: 'Aug 2026 - Oct 2026',
      title: 'Cloud & AI Innovations Intern - Persistent Systems Ltd.',
      logo: '/images/persistent.png',
      company: 'Persistent Systems Ltd.',
      description:
        'Spearheaded the development of SupportSense AI, an enterprise customer support ticketing ecosystem featuring automated triage, sentiment monitoring, and resolution benchmarks. Built full-stack microservices with FastAPI, React, and Supabase with LLM integrations.',
    },
    {
      dates: 'Aug 2026 - Sep 2026',
      title: 'Web Development & AI Automation Intern - Fluxatic Global',
      logo: '/images/fluxatic-global.png',
      company: 'Fluxatic Global',
      description:
        'Contributed to web development and AI-automation workflows, delivering client-facing digital solutions across UI/UX implementation, full-stack integration, and automated business processes.',
    },
    {
      dates: 'Oct 2025 - Jan 2026',
      title: 'AI Automation Intern - Backend & Mobile App Intern (CareMeez-Visiwell Solutions Pvt. Ltd.)',
      logo: '/images/caremeez.jpg',
      company: 'CareMeez-Visiwell Solutions',
      description:
        'Supported backend database operations including video processing and data handling. Improved frontend UI elements of the CareMeez mobile app and assisted in debugging, optimization, and feature enhancements across the application stack.',
    },
    {
      dates: 'Jul 2025 - Aug 2025',
      title: 'Artificial Intelligence Intern - Lenovo India',
      logo: '/images/lenovo.png',
      company: 'Lenovo India',
      description:
        'Focused on applied AI solutions, including NLP and prompt engineering. Built and deployed a Botpress chatbot and developed a Mental Health AI Assistant with contextual conversation flows and prompt fine-tuning.',
    },
    {
      dates: 'Jul 2024 - Aug 2024',
      title: 'QC Inspector - FIRST TECH CHALLENGE (FTC)',
      logo: '/images/ftc.png',
      company: 'FIRST Tech Challenge',
      description:
        'Served as a Robot Inspector ensuring compliance with official FTC rules and safety guidelines. Inspected participant robots, verified legal components, and worked with event officials to uphold safety and integrity.',
    },
  ],
  education: [
    {
      dates: 'Jul 2023 - Jul 2027',
      title: 'Bachelor of Engineering (BE), Computer Engineering - Agnel Institute of Technology and Design',
      description:
        'Focused on software engineering fundamentals with a strong interest in systems, AI, and application integration.',
    },
  ],
  services: [
    { title: 'Web Development', description: 'Web Development (React/Next.js) and API-driven architectures. Mobile app development (Flutter). Android/iOS work.' },
    { title: 'Creative Design', description: 'Canvas and Related designing Services. Web Design and clean UI/UX presentation for modern, user-friendly experiences.' },
    { title: 'Digital Marketing', description: 'Digital marketing, social media marketing, and marketing strategy for projects and businesses.' },
  ],
  projects: [
    {
      title: 'SupportSense AI',
      category: 'Enterprise AI',
      description: 'Enterprise customer support ticketing ecosystem with automated triage, sentiment monitoring, and LLM-powered resolution benchmarks.',
      tools: 'JavaScript, FastAPI, React, Supabase, LLM',
      link: 'https://github.com/ByteLounge/SupportSenseAI',
      image: '/images/proj-supportsense.svg'
    },
    {
      title: 'SAR Crop Intelligence',
      category: 'Machine Learning & Geospatial',
      description: 'Multi-temporal X-band SAR pipeline for crop mapping and cultivated area estimation using machine learning and feature engineering.',
      tools: 'Python, Machine Learning, Geospatial, SAR',
      link: 'https://github.com/ByteLounge/sar-crop-intelligence',
      image: '/images/proj-sar-crop.svg'
    },
    {
      title: 'NavGOX',
      category: 'Full-Stack Application',
      description: 'Modern navigation and web platform built with TypeScript for fast, clean user experiences.',
      tools: 'TypeScript, React, Web',
      link: 'https://github.com/ByteLounge/NavGOX',
      image: '/images/proj-navgox.svg'
    },
    {
      title: 'QS Lead Intelligence',
      category: 'AI & Automation',
      description: 'Lead intelligence and workflow automation dashboard engineered in TypeScript.',
      tools: 'TypeScript, Automation, Analytics',
      link: 'https://github.com/ByteLounge/QS-Lead-Intelligence',
      image: '/images/proj-qs-lead.svg'
    },
    {
      title: 'Sneaker AI',
      category: 'Artificial Intelligence',
      description: 'Deep learning sneaker classification and recommendation web application built with TensorFlow and Flask.',
      tools: 'Python, TensorFlow, Keras, Flask',
      link: 'https://github.com/ByteLounge/SneakerAI',
      image: '/images/proj-sneaker-ai.svg'
    },
    {
      title: 'NIDS',
      category: 'Cybersecurity',
      description: 'Real-time Network Intrusion Detection System combining packet sniffing with machine learning classification.',
      tools: 'Python, Scapy, Machine Learning',
      link: 'https://github.com/ByteLounge/Network-Intrusion-Detection-System',
      image: '/images/proj-nids.svg'
    }
  ]
};
