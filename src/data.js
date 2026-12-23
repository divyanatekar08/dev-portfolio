import lidarPointCloud from './assets/projects/lidar-point-cloud.jpg';
import lidarVoxels from './assets/projects/lidar-voxelisation.jpg';
import homieBeforeAfter from './assets/projects/homie-before-after.jpg';
import homieAfter from './assets/projects/homie-after.jpg';
import yourVillageHome from './assets/projects/yourvillage-home.png';
import tomMap from './assets/projects/tom-nyc-map.jpg';
import wildfireTiles from './assets/projects/wildfire-sentinel2-tiles.jpg';

export const profile = {
  name: 'Divya Natekar',
  role: 'AI Engineer',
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

export const featured = [
  {
    id: 'homie',
    image: homieBeforeAfter,
    fit: 'natural',
    title: 'Homie AI',
    kicker: '1st place · PM Accelerator Cohort 11',
    description:
      'A 6-step AI furniture-shopping assistant. I led the agents and ranking pod: the tool-using agent loop, per-step guardrails, the ranking pipeline and an evaluation system that took preference extraction from 17/24 to 24/24.',
  },
  {
    id: 'lidar',
    title: 'Transient Object Removal in Urban LiDAR',
    kicker: 'NYU CUSP research · Experiential Learning Scholarship',
    description:
      'Separating permanent buildings from pedestrians, vehicles and clutter in dense 3D scans of a Brooklyn intersection, using RANSAC and KNN classification.',
    image: lidarVoxels,
  },
  {
    id: 'tom',
    image: tomMap,
    title: 'Thinking on the Move',
    kicker: 'NYU CUSP capstone · Downtown Brooklyn Partnership',
    description:
      'An LLM agent-based simulation of urban consumption choices from mobility traces, with Llama-3.1-8B and Qwen2.5-7B fine-tuned using LoRA.',
  },
  {
    id: 'village',
    image: yourVillageHome,
    fit: 'top',
    title: 'Your Village',
    kicker: 'Lead engineer · PM Accelerator',
    description:
      'A conversational AI relationship manager: voice memos in, grounded nudges out. Whisper streaming, entity extraction and zero-retention audio.',
  },
];

// category keys: ai, fullstack, research, spatial
export const projects = [
  {
    id: 'homie',
    image: homieAfter,
    title: 'Homie AI',
    description:
      'Agent loop with per-step tool permissions, a ranking pipeline with AI match rating, a streaming chat API and an automated evaluation system built on golden scenarios and synthetic personas.',
    categories: ['ai', 'fullstack'],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'LiteLLM', 'Langfuse'],
    note: 'Team project',
  },
  {
    id: 'village',
    image: yourVillageHome,
    fit: 'top',
    title: 'Your Village',
    description:
      'AI relationship manager that turns voice memos into contacts, commitments and dates, then nudges you at the right time, grounded in versioned context snapshots.',
    categories: ['ai', 'fullstack'],
    tags: ['Next.js', 'Supabase', 'Whisper', 'Gemini', 'Langfuse'],
    note: 'Company NDA',
  },
  {
    id: 'tom',
    image: tomMap,
    title: 'Thinking on the Move',
    description:
      'LLM agent-based simulation of urban consumption choices, with synthetic personas across regional demographics choosing between real points of interest.',
    categories: ['ai', 'research', 'spatial'],
    tags: ['LLM Agents', 'LoRA', 'Llama-3.1', 'Qwen2.5', 'Embeddings'],
    note: 'Company NDA',
  },
  {
    id: 'lidar',
    title: 'Transient Object Removal in Urban LiDAR',
    description:
      'Dense 3D scans of the Jay St – Willoughby St intersection, filtered with RANSAC and KNN classification to keep buildings and remove moving clutter.',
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

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'TypeScript', 'Java', 'C++'] },
  {
    group: 'AI & LLMs',
    items: ['LLM Agents & Tool Calling', 'RAG', 'Guardrails', 'LLM Evaluation', 'Fine-Tuning (LoRA)', 'Embeddings', 'LiteLLM', 'PyTorch', 'TensorFlow'],
  },
  { group: 'ML & Data', items: ['Agent-Based Simulation', 'Point Clouds (RANSAC, KNN)', 'Spatial Analytics'] },
  { group: 'Backend', items: ['FastAPI', 'Server-Sent Events', 'REST APIs', 'Next.js', 'Spring Boot'] },
  { group: 'Data & Cloud', items: ['PostgreSQL', 'Supabase', 'SQLAlchemy', 'Alembic', 'Docker', 'Azure', 'Terraform', 'Kafka', 'Vercel'] },
  { group: 'Testing & Observability', items: ['pytest', 'mypy', 'Ruff', 'GitHub Actions', 'Langfuse', 'Sentry'] },
];

export const education = [
  {
    degree: 'M.S. in Urban Data Science',
    school: 'New York University, Tandon School of Engineering',
    detail: 'Center for Urban Science + Progress · GPA 3.61 / 4.0',
    period: 'Sept 2024 – May 2026',
    courses: ['Machine Learning for Cities', 'Urban Computing & AI', 'Applied Data Science', 'Advanced Spatial Analytics', 'Virtual & Augmented Reality', 'Data Governance, Ethics & Privacy'],
    honor: 'CUSP Experiential Learning Scholar 2025',
  },
  {
    degree: 'B.Tech in Computer Science and Engineering',
    school: 'Manipal University Jaipur',
    detail: 'Specialization in Cloud Computing',
    period: 'July 2019 – July 2023',
    courses: ['Data Structures & Algorithms', 'Design & Analysis of Algorithms', 'Operating Systems', 'Database Management Systems', 'Computer Networks', 'AI & Soft Computing', 'Machine Learning', 'Cloud Computing & Virtualization'],
  },
];
