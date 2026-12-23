import lidarPointCloud from './assets/projects/lidar-point-cloud.jpg';
import homieRoom from './assets/projects/homie-room.jpg';
import yourVillageHome from './assets/projects/yourvillage-home.png';
import tomMap from './assets/projects/tom-nyc-map.jpg';
import wildfireTiles from './assets/projects/wildfire-sentinel2-tiles.jpg';

export const profile = {
  name: 'Divya Natekar',
  role: 'AI Engineer',
  availability: 'Open to AI Engineer and ML Engineer roles',
  tagline:
    'I build LLM agents, ranking systems and the evaluation pipelines that keep them honest.',
  email: 'dyn2009@nyu.edu',
  links: {
    github: 'https://github.com/divyanatekar08',
    linkedin: 'https://www.linkedin.com/in/divya-yeshwant-natekar/',
    resume: '/Divya_Natekar_Resume.pdf',
  },
  results: [
    { value: '1st', label: 'place in PM Accelerator Cohort 11, with Homie AI' },
    { value: '24/24', label: 'on the preference extraction eval, up from 17/24' },
    { value: '0.97', label: 'AUC detecting wildfires in satellite tiles' },
    { value: '1.36M', label: 'LiDAR points in the Brooklyn street scan' },
  ],
};

// category keys: ai, fullstack, research, spatial
export const projects = [
  {
    id: 'homie',
    image: homieRoom,
    title: 'Homie AI',
    kicker: '1st place · PM Accelerator Cohort 11',
    description:
      'A 6-step AI furniture-shopping assistant. I led the agents and ranking pod: an agent loop with per-step tool permissions, a ranking pipeline with AI match rating, a streaming chat API and an automated evaluation system built on golden scenarios and synthetic personas, which took preference extraction from 17/24 to 24/24.',
    categories: ['ai', 'fullstack'],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'LiteLLM', 'Langfuse'],
    note: 'Company NDA',
  },
  {
    id: 'village',
    image: yourVillageHome,
    fit: 'top',
    title: 'Your Village',
    kicker: 'Lead engineer · PM Accelerator',
    description:
      'AI relationship manager that turns voice memos into contacts, commitments and dates, then nudges you at the right time, grounded in versioned context snapshots. Whisper streaming, entity extraction and zero-retention audio.',
    categories: ['ai', 'fullstack'],
    tags: ['Next.js', 'Supabase', 'Whisper', 'Gemini', 'Langfuse'],
    note: 'Company NDA',
  },
  {
    id: 'tom',
    image: tomMap,
    title: 'Thinking on the Move',
    kicker: 'NYU CUSP capstone · Downtown Brooklyn Partnership',
    description:
      'LLM agent-based simulation of urban consumption choices from mobility traces, with synthetic personas across regional demographics choosing between real points of interest. Llama-3.1-8B and Qwen2.5-7B fine-tuned using LoRA.',
    categories: ['ai', 'research', 'spatial'],
    tags: ['LLM Agents', 'LoRA', 'Llama-3.1', 'Qwen2.5', 'Embeddings'],
    note: 'Company NDA',
  },
  {
    id: 'lidar',
    title: 'Transient Object Removal in Urban LiDAR',
    kicker: 'NYU CUSP research · Experiential Learning Scholarship',
    description:
      'Dense 3D scans of the Jay St – Willoughby St intersection, filtered with RANSAC and KNN classification to keep buildings and remove pedestrians, vehicles and other moving clutter.',
    categories: ['research', 'spatial'],
    tags: ['Python', 'Open3D', 'RANSAC', 'KNN', 'Point Clouds'],
    image: lidarPointCloud,
    links: [
      { label: 'GitHub', href: 'https://github.com/divyanatekar08/lidar-point-cloud' },
      { label: '3D model', href: 'https://skfb.ly/6TPSy' },
    ],
  },
  {
    id: 'wildfire',
    title: 'Wildfire Detection from Satellite Imagery',
    description:
      'Sentinel-2 image tiles of California labelled with NASA FIRMS fire detections, classified by an EfficientNetV2B0 model with a LoRA-style adaptation layer: 91% accuracy and 0.97 AUC on held-out tiles.',
    categories: ['ai', 'spatial'],
    tags: ['Python', 'TensorFlow', 'LoRA', 'Google Earth Engine', 'Sentinel-2'],
    image: wildfireTiles,
    links: [
      { label: 'GitHub', href: 'https://github.com/divyanatekar08/sentinel2-firms-lora-wildfire-detection' },
    ],
  },
];

export const filters = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI & LLMs' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'research', label: 'Research' },
  { key: 'spatial', label: 'Spatial & 3D' },
];

export const experience = [
  {
    role: 'AI Engineer & Pod Lead, Agents and Ranking',
    org: 'PM Accelerator · Homie AI',
    place: 'Remote',
    period: 'Oct 2026 – Dec 2026',
    points: [
      'Led the agents and ranking pod on the team that won 1st place in Cohort 11.',
      'Built tool-using agent state machines with per-step tool permissions and guardrails that eliminated unsourced price, size and stock statements.',
      'Designed an evaluation system with golden scenarios and 50 synthetic personas: preference extraction from 17/24 to 24/24, and 15/15 on held-out cases.',
      'Built the streaming chat API and model gateway with per-turn spend caps, Langfuse tracing and Sentry reporting; set up CI with linting, type checks and migration tests.',
    ],
  },
  {
    role: 'Software Engineer Intern, AI/ML: Lead Engineer',
    org: 'PM Accelerator · Your Village',
    place: 'Remote',
    period: 'Aug 2026 – Oct 2026',
    points: [
      'One of two lead engineers building a conversational AI relationship manager from scratch.',
      'Grounded every nudge in versioned context snapshots, with self-healing schema repair for near-100% structured JSON extraction.',
      'Sub-second audio and text ingestion with Whisper streaming and an asynchronous CQRS design; raw audio deleted right after transcription.',
    ],
  },
  {
    role: 'Software Development Intern',
    org: 'L&T Technology Services',
    place: 'Airoli, India',
    period: 'Jan 2023 – Jul 2023',
    points: [
      'Java Spring Boot microservices ingesting telemetry from connected medical wearables on the Philips HSDP cloud.',
      'Streaming IoT pipelines with Apache Kafka, and Azure infrastructure managed with Terraform.',
    ],
  },
];

// size: share of the row, half by default
export const skills = [
  {
    group: 'AI & LLMs',
    tone: 'teal',
    size: 'wide',
    items: ['LLM Agents & Tool Calling', 'RAG', 'Guardrails', 'LLM Evaluation', 'Fine-Tuning (LoRA)', 'Embeddings', 'LiteLLM', 'PyTorch', 'TensorFlow'],
  },
  {
    group: 'Languages',
    tone: 'indigo',
    size: 'narrow',
    items: ['Python', 'SQL', 'TypeScript', 'Java', 'C++'],
  },
  {
    group: 'ML & Data',
    tone: 'green',
    items: ['Agent-Based Simulation', 'Point Clouds (RANSAC, KNN)', 'Spatial Analytics'],
  },
  {
    group: 'Data & Cloud',
    tone: 'lavender',
    items: ['PostgreSQL', 'Supabase', 'SQLAlchemy', 'Alembic', 'Docker', 'Azure', 'Terraform', 'Kafka', 'Vercel'],
  },
  {
    group: 'Backend',
    tone: 'indigo',
    items: ['FastAPI', 'Server-Sent Events', 'REST APIs', 'Next.js', 'Spring Boot'],
  },
  {
    group: 'Testing & Observability',
    tone: 'teal',
    items: ['pytest', 'mypy', 'Ruff', 'GitHub Actions', 'Langfuse', 'Sentry'],
  },
];

export const education = [
  {
    tone: 'lavender',
    degree: 'M.S. in Urban Data Science',
    school: 'New York University, Tandon School of Engineering',
    detail: 'Center for Urban Science + Progress · GPA 3.61 / 4.0',
    period: 'Sept 2024 – May 2026',
    courses: ['Machine Learning for Cities', 'Urban Computing & AI', 'Applied Data Science', 'Advanced Spatial Analytics', 'Virtual & Augmented Reality', 'Data Governance, Ethics & Privacy'],
    award: { title: 'CUSP Experiential Learning Scholar', detail: 'NYU Tandon · 2025' },
  },
  {
    tone: 'teal',
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'Manipal University Jaipur',
    detail: 'Specialization in Cloud Computing',
    period: 'July 2019 – July 2023',
    courses: ['Data Structures & Algorithms', 'Design & Analysis of Algorithms', 'Operating Systems', 'Database Management Systems', 'Computer Networks', 'AI & Soft Computing', 'Machine Learning', 'Cloud Computing & Virtualization'],
    award: { title: 'Team Honorable Mention', detail: 'Techstars Startup Weekend Jaipur · Jan 2020' },
  },
];
