import {
  CapabilityGroup,
  CaseStudy,
  EducationInfo,
  ExperienceRole,
  ProfileInfo,
  ProjectCategory,
  RecognitionItem,
  StatItem,
} from '../models/portfolio.model';

export const PROFILE: ProfileInfo = {
  name: 'Suhas B Rao',
  title: 'Senior Software Engineer',
  company: 'Perfaware India Pvt. Ltd.',
  location: 'Bengaluru, India',
  email: 'suhas.b.rao.mail@gmail.com',
  githubUrl: 'https://github.com/SuhasBRao',
  linkedinUrl: 'https://www.linkedin.com/in/suhasbrao/',
  avatarUrl: '/SuhasBRao.jpeg',
  rotatingFocus: [
    'Senior Software Engineer · IBM Sterling OMS',
    'AI agents & n8n automation for enterprise ops',
    'Angular micro frontends, Java & Spring Boot',
    'Trailblazing Innovator · 2× Hackathon Winner',
  ],
};

export const HERO_STATS: StatItem[] = [
  { value: '~4 yrs', label: 'IBM Sterling OMS delivery' },
  { value: '+20%', label: 'Call center agent productivity' },
  { value: '2× Winner', label: 'Annual hackathons (1st & 3rd)' },
  { value: '4 Brands', label: 'Global retail clients shipped' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Automation',
  'Sterling OMS',
  'Tooling',
  'Angular',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'oms-comparison-tool',
    eyebrow: 'Flagship · AI & Automation',
    title: 'Intelligent Sterling OMS Comparison Tool',
    summary:
      'A multi-core comparison engine and AI summary agent that audits 400+ Sterling OMS configuration files and translates raw XML diffs into plain-English risk reports.',
    problem:
      'Comparing large 60MB+ Sterling OMS XML configuration exports across environments was slow, error-prone, and difficult for stakeholders to review safely.',
    approach:
      'Built a Python comparison engine with multi-core parallel processing, paired with an IBM Watsonx Orchestrate + n8n agent that tags risk profiles (flagging deletions as high-risk) and generates semantic summaries.',
    outcome:
      'Turned raw XML diff audits across 400+ config files into readable, stakeholder-ready summaries — catching high-risk configuration drift before deployment.',
    tags: ['AI & Automation', 'Sterling OMS', 'Tooling'],
    tech: ['Python', 'Watsonx Orchestrate', 'n8n', 'Docker', 'SSH'],
  },
  {
    id: 'omoc-mtls-proxy',
    eyebrow: 'Developer Tooling · Infrastructure',
    title: 'OMOC mTLS Proxy Connector',
    summary:
      'A containerized mutual-TLS proxy enabling engineers to run local UI builds against live IBM Sterling QA/UAT APIs without manual certificate wrangling.',
    problem:
      'Local development against IBM Sterling Order Management required complex mutual TLS (mTLS) handshakes and encrypted identity certificates, slowing down UI iteration.',
    approach:
      'Engineered a Node.js request interceptor managing persistent socket connections and certificate header injection, containerized with Docker and OpenSSL for WSL, Linux, and macOS parity.',
    outcome:
      'Enabled cross-platform teams to render local UI components seamlessly against live QA/UAT data, cutting local setup friction significantly.',
    tags: ['Tooling', 'Sterling OMS'],
    tech: ['Node.js', 'Docker', 'OpenSSL', 'mTLS', 'Sterling OMS'],
  },
  {
    id: 'call-center-ai',
    eyebrow: 'Hackathon Winner · AI Agents',
    title: 'Call Center AI Assistant',
    summary:
      'A conversational AI assistant built with an open-source Llama LLM and embedded directly inside IBM Next Gen Call Center.',
    problem:
      'Support agents had to navigate multiple screens to check orders, inspect product info, and handle appeasements while keeping live calls moving.',
    approach:
      'Designed an AI chat assistant backed by open-source Llama LLM integration inside the IBM Next Gen Call Center experience to assist agents with real-time order workflows.',
    outcome:
      'Won 1st Place at the 2024 Annual Hackathon, proving how open-source LLMs can augment enterprise call center workflows securely.',
    tags: ['AI & Automation', 'Sterling OMS', 'Angular'],
    tech: ['Llama LLM', 'Angular', 'Java', 'Spring Boot', 'Sterling OMS'],
    recognition: '1st Place · 2024 Hackathon',
  },
  {
    id: 'store-cc-modernization',
    eyebrow: 'Enterprise Delivery · Micro Frontends',
    title: 'Next Gen Store & Call Center Enhancements',
    summary:
      'Production customizations, performance debugging, and fulfillment flow redesigns for global retail brands including Lululemon, Eileen Fisher, and Farmacias Guadalajara.',
    problem:
      'High-volume store and call center teams hit slow multi-step lookup paths, inefficient batch picking, and database lock contention during peak operations.',
    approach:
      'Shipped Order Preview, Customer Wishlist, and Favourites features in Angular micro frontends; re-engineered batch-picking grouped by style number; and traced an OOB API generating FOR UPDATE queries causing DB lock contention.',
    outcome:
      'Improved call center agent productivity by 20%, accelerated store fulfillment, and eliminated critical connection leaks using Datadog and Splunk.',
    tags: ['Sterling OMS', 'Angular'],
    tech: ['Angular', 'TypeScript', 'Java', 'Oracle / DB2', 'Datadog', 'Splunk'],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'perfaware-sse',
    company: 'Perfaware India Private Limited',
    role: 'Senior Software Engineer',
    period: 'Jul 2026 – Present',
    location: 'Bengaluru, India',
    summary:
      'Leading reliability, performance engineering, and automation across IBM Sterling Store Engagement.',
    highlights: [
      'Identified database lock contention and connection leaks in IBM Sterling Store Engagement for Lululemon by tracing an OOB API generating FOR UPDATE queries.',
      'Re-engineered batch-picking flows in Sterling Store Engagement to group items by style number for faster store fulfillment.',
      'Built an n8n automation pipeline to capture and consolidate Datadog notebook telemetry with less manual effort.',
    ],
    focus: ['Sterling OMS', 'Performance Tuning', 'n8n', 'Datadog'],
  },
  {
    id: 'perfaware-se',
    company: 'Perfaware India Private Limited',
    role: 'Software Engineer',
    period: 'Jun 2024 – Jun 2026',
    location: 'Bengaluru, India',
    summary:
      'Built micro-frontend customizations and backend integrations for Lululemon, Eileen Fisher, and Farmacias Guadalajara.',
    highlights: [
      'Delivered major features including Order Preview in order search, Customer Wishlist, and Favourites based on order history — improving agent productivity by 20%.',
      'Customized order placement and processing workflows across IBM Store Engagement and Next Gen Call Center.',
      'Maintained and optimized application performance and reliability using Datadog and Splunk.',
    ],
    focus: ['Angular', 'Micro Frontends', 'Java', 'Spring Boot', 'Splunk'],
  },
  {
    id: 'perfaware-trainee',
    company: 'Perfaware India Private Limited',
    role: 'Software Engineer Trainee',
    period: 'Jan 2023 – Jun 2024',
    location: 'Bengaluru, India',
    summary:
      'Delivered cloud and OMS solutions for Delsol Woolworth and Lululemon while ramping up on AWS and containerized deployments.',
    highlights: [
      'Worked on IBM Sterling applications for Delsol Woolworth and Lululemon.',
      'Gained hands-on experience deploying and managing containerized Sterling applications on AWS.',
    ],
    focus: ['Sterling OMS', 'AWS', 'Containers', 'Java'],
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: 'trailblazer',
    place: 'Trailblazing Innovator',
    event: 'Perfaware Award',
    date: 'Jan 2026',
    project: 'Innovation in Sterling Store Engagement & Call Center',
    tier: 'award',
  },
  {
    id: 'hack-1',
    place: '1st Place',
    event: '2024 Annual Hackathon',
    date: 'Dec 2024',
    project: 'AI chat assistant for Next Gen Call Center (Llama LLM)',
    tier: 'first',
  },
  {
    id: 'rookie',
    place: 'Rookie of the Year',
    event: 'Perfaware Award',
    date: 'Jan 2024',
    project: 'Client delivery & rapid Sterling OMS adoption',
    tier: 'award',
  },
  {
    id: 'hack-3',
    place: '3rd Place',
    event: '2023 Annual Hackathon',
    date: 'Dec 2023',
    project: 'B2B product customization use case for Salesforce',
    tier: 'third',
  },
];

export const EDUCATION: EducationInfo = {
  degree: 'B.E., Electronics & Communication',
  institution: 'JSS Science and Technology University, Mysuru (formerly SJCE)',
  period: '2018 – 2022',
  score: 'CGPA 8.80',
};

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'oms',
    title: 'Enterprise OMS',
    description: 'Deep production delivery across IBM Sterling Order Management and retail fulfillment suites.',
    skills: ['Sterling OMS', 'Store Engagement', 'Next Gen Call Center', 'Micro Frontends', 'CDT Audits'],
  },
  {
    id: 'languages-frameworks',
    title: 'Languages & Frameworks',
    description: 'Full-stack engineering from responsive operator UIs to backend APIs and proxies.',
    skills: ['Java', 'TypeScript', 'Angular', 'Spring Boot', 'Node.js'],
  },
  {
    id: 'data-cloud',
    title: 'Data, Cloud & Tooling',
    description: 'Scalable storage, containerized environments, and secure local-to-cloud development.',
    skills: ['Oracle', 'DB2', 'AWS (EC2, S3, RDS)', 'Docker', 'OpenSSL', 'Git & GitHub'],
  },
  {
    id: 'ai-observability',
    title: 'AI, Automation & Observability',
    description: 'Agentic workflows, automated telemetry pipelines, and production performance tracing.',
    skills: ['Watsonx Orchestrate', 'WatsonX ADK', 'Llama LLMs', 'n8n', 'Datadog', 'Splunk'],
  },
];
