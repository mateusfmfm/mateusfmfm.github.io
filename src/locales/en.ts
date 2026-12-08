export default {
  header: {
    about: "About",
    experience: "Commercial and Production Experiences",
    education: "Education",
    softSkills: "Soft skills",
    projects: "Projects",
    languagePt: "Switch to Portuguese",
    languageEn: "Switch to English",
    downloadCv: "Download CV",
    downloadAts: "Download for ATS",
    downloadAtsWithoutContacts: "Download without contacts",
  },
  cv: {
    summary: "Professional Summary",
    summaryBody:
      "Software Engineer with experience building software solutions across mobile, web and desktop. Passionate about learning and clean architecture. Currently pursuing a postgraduate degree in IA Engineering for Developers at FIAP. Specialized in Flutter, Angular, Go, React and real-time systems, with experience leading development on high-traffic applications serving millions of users.",
    skills: "Technical Skills",
    skillCategories: {
      languages: "Programming Languages",
      frontend: "Front-end",
      backend: "Back-end",
      protocols: "Communication Protocols",
      databases: "Databases",
      cloud: "Cloud",
      devops: "DevOps & Tools",
      ai: "Artificial Intelligence",
      practices: "Practices",
    },
    experience: "Work Experience",
    experienceBullets: {
      bancoBv: [
        "Led Flutter and Angular development for credit and loan products in an app with 10 million users.",
        "Improved the legacy codebase and shipped new features with clean architecture across 200+ interconnected microapps.",
        "Delivered with BLoC, Riverpod, unit and widget tests, and REST, WebSocket, Deep Link, and push notification integrations.",
        "Drove Angular architecture decisions for the microfrontends, splitting features into independent, reusable components.",
        "Covered the Angular apps with Jasmine unit tests to protect component behavior across the microfrontends.",
        "Supported AI integration: LLM and RAG agents for the DevOps pipeline and the products, using Cursor, GitHub Actions, and Gemini.",
      ],
      cerc: [
        "Built the carbon-credit web platform in Angular 14 and the mobile MVP in Flutter.",
        "Integrated both products with a Go REST API in a microservices architecture.",
        "Defined the Angular microfrontend architecture and componentization so features stayed isolated and reusable.",
        "Wrote Jasmine unit tests for the Angular components to lock in behavior as the platform evolved.",
        "Used RabbitMQ, gRPC, GORM, and PostgreSQL.",
      ],
      headson: [
        "Built a fintech wallet app for payments and investments with Go, Flutter, and React.",
        "Delivered the product with Next.js, Zustand, BLoC, Tailwind CSS, Gin, GORM, and OpenTelemetry.",
        "Deployed the application on Azure.",
      ],
    },
    projects: "GitHub Projects",
    education: "Education",
    softSkills: "Soft Skills",
    softSkillBullets: {
      frontendCraft:
        "Attention to detail in frontend work: Strong critical eye for responsiveness and faithfully reproducing prototypes to ensure consistent user experience across devices.",
      codeQuality:
        "Methodical code quality: Consistently apply Clean Code and SOLID principles, maintain unit tests to protect quality, and keep technical documentation and Storybooks up to date.",
      userExperience:
        "Engagement with user experience: Actively contribute to discussions aligning user experience and business rules with development decisions, ensuring clear reflection in the interface and usage flow.",
    },
  },
  intro: {
    badge: "🚀 Available for new projects",
    title: "I'm Mateus Félix",
    bio: "Hi, I'm a software engineer from Santos/Brazil with 10 years of experience. Passionate about learning and building software solutions, I'm currently pursuing a postgraduate degree in IA Engineering for Developers at FIAP.",
  },
  contacts: {
    location: "Location",
    locationValue: "Santos, Brazil",
    email: "Email",
    telegram: "Telegram",
    linkedin: "LinkedIn",
    github: "GitHub",
    whatsapp: "Phone/WhatsApp",
  },
  skills: {
    title: "Main skills",
    description:
      "I've had the opportunity to work with a variety of technologies throughout my career, and I'm passionate about learning. This list is always being updated.",
    tabsPlaceholder: "[ Interactive tabs component will go here ]",
    categories: {
      ai: "Artificial Intelligence",
      languages: "Programming / Markup / Stylesheet languages",
      frontend: "Front-end — frameworks and libraries",
      backend: "Back-end — frameworks and libraries",
      protocols: "Communication protocols (construction and consumption)",
      databases: "Databases",
      cloud: "Cloud",
      deployment: "Work / Deployment environment",
      others: "Others",
    },
  },
  experiences: {
    title: "Experience",
    description:
      "Where I've been and what I've built throughout my professional journey. This is the list of projects I worked on in continuous production. I also have experience with one-off development across several stacks.",
    items: {
      bancoBv: {
        name: "Banco BV",
        role: "Frontend Engineer (Flutter/Angular)",
        time: "Aug/2024 - Nov/2026",
        description:
          "In an app with 10 million users, I led mobile (Flutter) and web (Angular) development for credit and loan products, helping improve the legacy codebase and shipping new features with clean architecture across more than 200 interconnected microapps, using BLoC and Riverpod for state management, unit and widget tests, and REST, WebSockets, Deep Link, and Push Notification integrations. On the Angular side, I drove architecture decisions for the microfrontends, splitting features into independent, reusable components. I also covered the Angular apps with Jasmine unit tests to protect component behavior across the microfrontends. I supported the AI integration with LLM and RAG agents for the DevOps pipeline and the products, using Cursor, GitHub Actions, and Gemini.",
      },
      wowe: {
        name: "Wowe",
        role: "Software Engineer (Go/React/Flutter)",
        time: "Nov/2023 - Aug/2024",
        description:
          "I built 100% of the backend (Go and GraphQL) and 100% of the frontend (React and Flutter) for a social network app for sharing experiences and trends, using clean architecture on both sides. The project used tools such as GraphQL, Google Places, and Elasticsearch, among others, with full Apollo GraphQL integration, Push Notifications, and WebSocket for some features, plus Google Cloud for deployment and consumption of services such as Places, Cloud Run, Cloud Storage, and Firebase. I also integrated OpenAI to filter posts, images, and videos with the Moderation API.",
      },
      viva: {
        name: "Viva Translate",
        role: "Software Engineer (Flutter Desktop/React/Python)",
        time: "Nov/2023 - Feb/2024",
        description:
          "On an AI-based product, I worked as a frontend specialist (Flutter Desktop and React) and on the Python and FastAPI integration of a real-time AI video-call translation product, available as a Chrome extension or desktop app, with integration for Teams, Google Meet, and Zoom. The integration was done directly with native code through Platform and Method Channels in C and Swift. User audio capture was built and sent through a proxy to Whisper for transcription and to a GPT model for real-time translation.",
      },
      cerc: {
        name: "CERC",
        role: "Frontend Engineer (Angular/Flutter/Go)",
        time: "Dec/2022 - Nov/2023",
        description:
          "Worked end-to-end on building a carbon credit web platform with Angular 14 and the mobile MVP with Flutter, integrated with a REST API built in Go, using tools such as RabbitMQ, gRPC, GORM, and PostgreSQL in a microservices architecture. I defined the Angular microfrontend architecture and componentization so features stayed isolated and reusable, and wrote Jasmine unit tests for the Angular components to lock in behavior as the platform evolved.",
      },
      headson: {
        name: "HeadsOn",
        role: "Software Engineer (Flutter/Go/React)",
        time: "Jan/2022 - Dec/2022",
        description:
          "Working with Go, Flutter, and React, I worked as a fullstack developer building an app for a fintech, managing users' digital wallets with a focus on payments and investments, using tools such as NextJS, Zustand, BLoC, TailwindCSS, GIN, GORM, and OpenTelemetry, deployed on Azure.",
      },
      linx: {
        name: "Linx",
        role: "Frontend Developer (Flutter/Angular)",
        time: "Nov/2019 - Dec/2022",
        description:
          "Using Angular and Flutter, I worked on the Nova Conta Linx digital bank, a white-label project integrated via BFF and GraphQL, delivering a complete financial payments solution and using the same system for different clients.",
      },
      expor: {
        name: "Expor Mannequins",
        role: "Fullstack Developer (Go/Python/Node.js/React)",
        time: "Jan/2017 - Oct/2019",
        description:
          "I worked as a fullstack developer supporting the development of the company's internal system based in logistics, supply chain, transport and inventory management, built in Go and Python, as well as the web platform in Node.js and React.",
      },
    },
  },
  education: {
    title: "Education",
    items: {
      fiap: {
        degree: "Postgraduate Degree in IA Engineering for Developers",
        institution: "FIAP",
        time: "In progress - Oct/2026 to Jul/2027",
        description:
          "Postgraduate program focused on software development applied to Artificial Intelligence, Machine Learning, and Natural Language Processing. It covers LLMs, generative AI, fine-tuning and RAG, analysis of text, audio, and video, and implementing models in the cloud with AWS and Azure.",
      },
      ufabc: {
        degree: "Bachelor's Degree in Science and Technology",
        institution: "Federal University of ABC",
        time: "2012-2017",
      },
      anhembi: {
        degree: "Bachelor's Degree in Systems Development",
        institution: "Anhembi Morumbi",
        time: "2017-2020",
      },
    },
  },
  softSkills: {
    title: "Soft skills",
    items: {
      frontendCraft: {
        title: "Attention to detail in frontend work",
        description:
          "I am a perfectionist when building frontend interfaces. I bring a sharp critical eye to responsiveness and to faithfully reproducing prototypes, so that each screen lives up to the design and the experience remains consistent across devices.",
      },
      codeQuality: {
        title: "Methodical code quality",
        description:
          "From backend to frontend, I am methodical about code quality. I consistently apply Clean Code and SOLID practices, and I work to keep the project aligned with unit tests in order to protect the quality of each delivery and reduce regressions throughout development. I also keep project documentation current, whether as technical documentation, markdown, or a component Storybook for reuse when building prototypes.",
      },
      userExperience: {
        title: "Engagement with user experience",
        description:
          "I am highly engaged when alignment involves user experience and business rules, and how they translate into development. I like to contribute to those discussions so that product decisions are reflected clearly in the interface, the development logic, and the usage flow.",
      },
    },
  },
  projects: {
    title: "GitHub Portfolio",
    description:
      "Some of my personal and open source projects with higher complexity.",
    flightTracker: {
      tag: "Go, React",
      name: "flight-tracker",
      description:
        "High-performance concurrent event engine in Go and Angular that tracks aircraft from the OpenSky Network API and streams real-time updates to clients via GraphQL Subscriptions (WebSockets).",
    },
    arcadeVault: {
      tag: "Go, Angular",
      name: "arcade-vault",
      description:
        "Full arcade store built with Angular, Go,gRPC + GraphQL microservices, Clean Architecture, PostgreSQL (sqlc/pgx), RabbitMQ, and OpenTelemetry -> Jaeger, integrated with the Stripe payment gateway.",
    },
    setTheTheme: {
      tag: "Flutter",
      name: "flutter-set-the-theme",
      description:
        "White-label Flutter project, ready to run with the --flavor flag, adapting colors and assets for each configured theme.",
    },
  },
} as const;
