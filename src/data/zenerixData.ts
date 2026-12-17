export interface ZenerixService {
  id: string;
  number: string;
  slug: string;
  title: string;
  description: string;
  items: string[];
  seoTitle: string;
  seoDescription: string;
}

export const HERO_DATA = {
  eyebrow: "Technology. Creativity. Possibilities.",
  line1: "Ideas deserve more",
  line2Prefix: "than just",
  line2Accent: "execution.",
  supporting:
    "We combine technology, creativity, AI, and digital marketing to build powerful websites, create impactful content, and deliver smart digital solutions that grow your business.\nIs this conversation helpful so far?",
  primaryCta: "Let's Work Together",
  secondaryCta: "Explore Our Services",
};

export const ABOUT_DATA = {
  badge: "About Zenerix",
  titlePrefix: "Turning Ideas Into",
  titleAccent: "Digital Possibilities.",
  lead: "At Zenerix, we bring technology, creativity, and innovation together to help businesses grow in the digital world.",
  paragraphs: [
    "We are a creative technology agency focused on building impactful digital experiences, powerful brand identities, engaging visual content, and intelligent solutions. From website development and video production to digital marketing and AI-powered automation, we bring diverse capabilities under one roof.",
    "Our approach is simple: understand your vision, create with purpose, and deliver solutions that make a difference. We don't just focus on what's possible today; we create with tomorrow in mind.",
  ],
  signature: "Zenerix — Ideas Into Impact.",
};

export const WHY_ZENERIX = {
  badge: "Why Zenerix?",
  titlePrefix: "A Smarter Approach to Building Your",
  titleAccent: "Digital Future.",
  subtitle:
    "We believe the best digital solutions come from bringing creativity, technology, and strategy together. That's the approach we take with every project.",
  points: [
    {
      number: "01",
      title: "One Creative Partner",
      description: "Get access to multiple digital services in one place.",
    },
    {
      number: "02",
      title: "Purpose-Driven Solutions",
      description: "We take the time to understand your goals before getting started.",
    },
    {
      number: "03",
      title: "Modern Technology",
      description:
        "We use evolving tools and technologies to build relevant digital solutions.",
    },
    {
      number: "04",
      title: "Creative Thinking",
      description: "We bring fresh ideas to help your brand stand out.",
    },
    {
      number: "05",
      title: "Built Around You",
      description:
        "Every solution is shaped around your business, needs, and vision.",
    },
  ],
};

export const SERVICES_HEADER = {
  badge: "What We Do",
  titlePrefix: "Everything You Need to Take Your",
  titleAccent: "Business Digital.",
  description:
    "From technology to creative solutions, we bring the skills and ideas together to help turn your vision into reality.",
  cta: "Explore All Services",
};

export const SERVICES: ZenerixService[] = [
  {
    id: "technology-solutions",
    number: "01",
    slug: "technology-solutions",
    title: "Technology Solutions",
    description:
      "We design and develop modern digital solutions that help businesses work smarter, reach more people, and create better online experiences.",
    items: [
      "Website Development",
      "E-commerce Development",
      "Web Application Development",
    ],
    seoTitle: "Technology Solutions — Website, E-commerce & Web Apps | Zenerix",
    seoDescription:
      "Custom website development, e-commerce development, and web application development built to help businesses work smarter.",
  },
  {
    id: "video-production-editing",
    number: "02",
    slug: "video-production-editing",
    title: "Video Production & Editing",
    description:
      "We turn your ideas into engaging visual content that captures attention, communicates your message, and connects with your audience.",
    items: [
      "Instagram Reels & Shorts",
      "YouTube Video Editing",
      "Podcast Editing",
      "Documentaries",
      "Corporate & Promotional Videos",
      "Motion Graphics & VFX",
      "AI UGC Ads",
      "Product Advertisement Videos",
      "Short Films",
    ],
    seoTitle: "Video Production & Editing — Reels, YouTube, Ads & VFX | Zenerix",
    seoDescription:
      "Engaging visual storytelling including Reels & Shorts, YouTube editing, podcasts, documentaries, motion graphics, AI UGC ads, and short films.",
  },
  {
    id: "digital-marketing",
    number: "03",
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Getting noticed online takes more than just posting content. We help your brand reach the right audience, build visibility, and create meaningful connections.",
    items: [
      "Social Media Management",
      "SEO Optimization",
      "Meta & Google Ads",
      "Brand Promotion",
    ],
    seoTitle: "Digital Marketing — SEO, Meta & Google Ads & Growth | Zenerix",
    seoDescription:
      "Social media management, SEO optimization, Meta & Google Ads, and brand promotion to grow your digital visibility.",
  },
  {
    id: "creative-branding",
    number: "04",
    slug: "creative-branding",
    title: "Creative & Branding",
    description:
      "A strong brand starts with a clear visual identity. We create thoughtful designs that help your business build recognition and leave a lasting impression.",
    items: [
      "Logo Design",
      "Brand Identity Design",
      "Social Media Creatives",
      "Posters & Banners",
    ],
    seoTitle: "Creative & Branding — Logo & Brand Identity Design | Zenerix",
    seoDescription:
      "Distinctive logo design, brand identity systems, social media creatives, and posters & banners built for recognition.",
  },
  {
    id: "ai-automation",
    number: "05",
    slug: "ai-automation",
    title: "AI & Automation",
    description:
      "Make everyday business tasks simpler with intelligent technology. We explore practical AI solutions and automation that help reduce manual work and improve efficiency.",
    items: [
      "AI Chatbots",
      "Business Process Automation",
      "AI-Powered Web Applications",
    ],
    seoTitle: "AI & Automation — AI Chatbots & Process Automation | Zenerix",
    seoDescription:
      "Practical AI chatbots, business process automation, and AI-powered web applications that streamline operations.",
  },
];

export const PROCESS_DATA = {
  badge: "Our Process",
  titlePrefix: "From First Conversation to",
  titleAccent: "Final Delivery.",
  steps: [
    {
      step: "01",
      title: "Discover",
      description:
        "We start by understanding your business, goals, challenges, and the idea you want to bring to life.",
      highlights: [
        "Business & audience audit",
        "Goal & challenge mapping",
        "Concept feasibility check",
      ],
      outcome: "Clear direction & shared vision",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "We define the project direction, outline the key requirements, and identify the right approach.",
      highlights: [
        "Scope & feature blueprint",
        "Architecture & creative stack",
        "Milestones & delivery plan",
      ],
      outcome: "Actionable project roadmap",
    },
    {
      step: "03",
      title: "Create",
      description:
        "This is where ideas take shape. We combine technology and creativity to build your solution.",
      highlights: [
        "UI, web & AI engineering",
        "Brand, video & motion craft",
        "Collaborative build sprints",
      ],
      outcome: "Polished digital experience",
    },
    {
      step: "04",
      title: "Deliver",
      description:
        "We review, refine, and test everything before delivering the final result.",
      highlights: [
        "Cross-device QA & speed check",
        "Final polish & refinements",
        "Smooth launch & handoff",
      ],
      outcome: "Production-ready launch",
    },
    {
      step: "05",
      title: "Grow",
      description:
        "The journey doesn't have to end at delivery. We help you explore improvements and take the next step as your business evolves.",
      highlights: [
        "Performance & growth insights",
        "Marketing & AI optimization",
        "Ongoing feature scaling",
      ],
      outcome: "Continuous digital momentum",
    },
  ],
};

export const FAQS = [
  {
    q: "What makes Zenerix different from a single-service agency?",
    a: "As One Creative Partner, Zenerix brings technology solutions, video production, digital marketing, creative branding, and AI automation together under one roof so every part of your brand moves forward cohesively.",
  },
  {
    q: "How does your 5-step project workflow work?",
    a: "We follow a clear path from first conversation to final delivery: 01 Discover (understanding goals and challenges), 02 Plan (defining scope and direction), 03 Create (building with tech and creativity), 04 Deliver (reviewing, refining, and testing), and 05 Grow (continuous evolution).",
  },
  {
    q: "Can we engage Zenerix for website development, AI automation, and video together?",
    a: "Yes. You can engage us for an individual discipline—such as Website Development, Video Editing, or AI Chatbots—or combine multiple services into one unified digital partnership.",
  },
  {
    q: "How do project agreements, pricing, and revisions work?",
    a: "Scope, deliverables, pricing, milestones, and revision rounds are mutually agreed upon before work starts. Reach out via our Contact page with your idea and goals for a tailored proposal.",
  },
];

export const CTA_SECTION = {
  badge: "Let's Create Something Meaningful",
  titleLine1: "Your Next Big Idea",
  titleAccent: "Starts Here.",
  description:
    "Have a project in mind? Looking for a website, creative content, a stronger brand identity, or a smarter business solution? We'd love to hear what you're planning. Let's talk about your idea and explore how we can bring it to life.",
  primaryCta: "Start a Project",
  secondaryCta: "Get in Touch",
};

export const CONTACT_PAGE_COPY = {
  badge: "Let's Talk",
  headline: "Have an Idea? Let's Bring It to Life.",
  paragraphs: [
    "Whether you're launching something new, looking to improve your existing business, or planning a creative project, we'd love to hear from you.",
    "Tell us a little about your idea, your goals, and what you're looking for. Together, we can explore the right solution for your project.",
  ],
  button: "Send Project Inquiry",
  directHeading: "Prefer a Direct Conversation?",
  directBody:
    "Sometimes, the best ideas start with a simple conversation. Let's connect and talk about what you have in mind.",
  closingLine: "Good things start with a conversation. Let's start yours.",
};

export const BUDGET_OPTIONS = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000+",
  "Flexible / Let's Discuss",
] as const;

export const MICROCOPY = {
  loadingScreen: "Preparing Something Great...",
  servicesLabel: "What We Do",
  portfolioLabel: "Selected Works",
  projectCta: "Start a Project",
  formSuccess: "Your message has been received!",
  formError: "Something went wrong. Please try again.",
  emptyPortfolio: "Our creative journey is just getting started.",
  notFoundHeading: "Looks Like You've Lost Your Way.",
  notFoundDescription: "The page you're looking for doesn't exist or has moved.",
  notFoundButton: "Back to Home",
};
