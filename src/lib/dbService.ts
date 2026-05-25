import fs from 'fs';
import path from 'path';
import bcryptjs from 'bcryptjs';
import { User, Project, Blog, Testimonial, Message, Skill, Experience, Service } from '../types';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

interface DatabaseSchema {
  users: User[];
  userCredentials: { [userId: string]: string }; // Map of userId to bcrypt hash
  projects: Project[];
  blogs: Blog[];
  testimonials: Testimonial[];
  messages: Message[];
  skills: Skill[];
  experiences: Experience[];
  services: Service[];
  visitorCount: number;
}

export function getDatabase(): DatabaseSchema {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const seededDB = generateSeedData();
    saveDatabase(seededDB);
    return seededDB;
  }

  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse database file, re-creating and seeding...', err);
    const seededDB = generateSeedData();
    saveDatabase(seededDB);
    return seededDB;
  }
}

export function saveDatabase(db: DatabaseSchema) {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function generateSeedData(): DatabaseSchema {
  const adminId = 'admin_user_' + Math.random().toString(36).substring(2, 9);
  const adminHash = bcryptjs.hashSync('admin123', 10);

  const defaultAdmin: User = {
    id: adminId,
    username: 'admin',
    name: 'Alex Mercer',
    email: 'tiwarijipratibha@gmail.com', // Dynamic boot from prompt metadata
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
    createdAt: new Date().toISOString()
  };

  const services: Service[] = [
    {
      id: 'srv_1',
      title: 'Full-Stack Web Development',
      description: 'End-to-end modern web applications built using highly robust frameworks (React, Next.js, Node.js) styled with elegant display layouts.',
      iconName: 'Code2',
      features: ['High Performance Rendering', 'Type-safe Backend APIs', 'Complex UI State Engines', 'Secure Cookie Auth Systems']
    },
    {
      id: 'srv_2',
      title: 'Cloud Systems & DevOps',
      description: 'Hardening and automating deployment pipelines using Kubernetes, Docker containers, and optimized microservices fabrics.',
      iconName: 'CloudLightning',
      features: ['CI/CD Workflow Engineering', 'Zero-Trust Security Policies', 'Horizontal Container Ingress', 'Performance Overhead Audits']
    },
    {
      id: 'srv_3',
      title: 'Interactive Interfaces & 3D AI',
      description: 'Creating cinematic web spatial interfaces, intelligent chatbots, and micro-interactive canvases styled with precise typography.',
      iconName: 'Sparkles',
      features: ['Framer Motion Orchestrations', 'AI Companion Grounding', 'Fluid Dynamic Transitions', 'Custom Vector Canvas Rendering']
    }
  ];

  const skills: Skill[] = [
    { id: 'sk_1', name: 'React / Next.js', category: 'frontend', level: 95, iconName: 'Laptop', createdAt: new Date().toISOString() },
    { id: 'sk_2', name: 'Tailwind CSS', category: 'frontend', level: 98, iconName: 'Palette', createdAt: new Date().toISOString() },
    { id: 'sk_3', name: 'TypeScript', category: 'frontend', level: 92, iconName: 'Cpu', createdAt: new Date().toISOString() },
    { id: 'sk_4', name: 'Framer Motion', category: 'frontend', level: 90, iconName: 'Music', createdAt: new Date().toISOString() },
    
    { id: 'sk_5', name: 'Node.js / Express', category: 'backend', level: 94, iconName: 'Server', createdAt: new Date().toISOString() },
    { id: 'sk_6', name: 'REST & GraphQL APIs', category: 'backend', level: 92, iconName: 'Network', createdAt: new Date().toISOString() },
    { id: 'sk_7', name: 'Firestore / SQL / JSON DB', category: 'backend', level: 88, iconName: 'Database', createdAt: new Date().toISOString() },
    { id: 'sk_8', name: 'JWT & Session Security', category: 'backend', level: 90, iconName: 'Lock', createdAt: new Date().toISOString() },
    
    { id: 'sk_9', name: 'Docker Containers', category: 'devops', level: 85, iconName: 'Boxes', createdAt: new Date().toISOString() },
    { id: 'sk_10', name: 'Vercel & Cloud Ingress', category: 'devops', level: 90, iconName: 'Cloud', createdAt: new Date().toISOString() },
    { id: 'sk_11', name: 'CI/CD Pipelines (GitHub Actions)', category: 'devops', level: 88, iconName: 'Workflow', createdAt: new Date().toISOString() },
    
    { id: 'sk_12', name: 'Figma to Code Layouts', category: 'tools', level: 95, iconName: 'Layers', createdAt: new Date().toISOString() },
    { id: 'sk_13', name: 'Git Systems v2', category: 'tools', level: 92, iconName: 'GitBranch', createdAt: new Date().toISOString() },
    { id: 'sk_14', name: 'Gemini Generative API', category: 'tools', level: 90, iconName: 'Bot', createdAt: new Date().toISOString() }
  ];

  const projects: Project[] = [
    {
      id: 'proj_1',
      title: 'Neural Codex - Dev Companion',
      description: 'An autonomous pair-programming assistant that analyzes abstract syntax trees and generates highly secure structural code solutions in real time.',
      category: 'Artificial Intelligence',
      tags: ['React', 'Node.js', 'Google GenAI SDK', 'Tailwind CSS'],
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
      featured: true,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'proj_2',
      title: 'Hyperion - Kubernetes Orchestrator',
      description: 'A robust dev-centric spatial mesh monitoring dashboard providing direct control overlays and live telemetry logs visualizers.',
      category: 'Cloud Devops',
      tags: ['Next.js', 'Express', 'D3.js Grid', 'Docker', 'JWT'],
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
      featured: true,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'proj_3',
      title: 'Elysian Web Spatial Protocol',
      description: 'A high-end glassmorphic interactive audio synthesizer coupled with an eye-safe stargazing timeline showing career Milestones.',
      category: 'Creative Engineering',
      tags: ['React', 'Framer Motion', 'Web Audio Synth', 'Figma Design'],
      image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
      liveUrl: 'https://github.com',
      githubUrl: 'https://github.com',
      featured: false,
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  const blogs: Blog[] = [
    {
      id: 'blog_1',
      title: 'Architecting Web Companions with Gemini 3.5',
      summary: 'Explore full-stack implementation details on integrating Google Gen AI models within Node.js to form highly context-aware sidekicks.',
      content: `## The Era of Contextual Companions

Generative AI is no longer a text playground. By moving Gemini logic server-side and using structured responses (\`responseSchema\`), we can create extremely predictable, high-speed, dynamic interfaces.

### Standard Server Side Integration

Using the robust \`@google/genai\` SDK, we can initialize a server client and execute requests securely:

\`\`\`typescript
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
\`\`\`

By proxying our API requests and applying rate-limiting, we hide the API secrets entirely from client inspection, which fully complies with standard zero-trust setups.

### Performance Tuning

1. **Lazy Initialization**: Initialize the model instances on request rather than boot.
2. **Context Compression**: Guide conversations under a centralized system instruction to keep token payloads lightweight.
3. **Structured Blueprints**: Enforce JSON schema responses on downstream routes to prevent invalid types.`,
      category: 'Artificial Intelligence',
      tags: ['Gemini', 'Node.js', 'TypeScript', 'Best Practices'],
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop',
      author: 'Alex Mercer',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'blog_2',
      title: 'Zero-Trust DevSecOps: Guarding Containers',
      summary: 'Procedures for scanning container configurations, establishing ingress routing policies, and preventing common server exploits.',
      content: `## Hardening Cloud Run Pipelines

Modern full-stack developers must consider supply-chain vulnerabilities, API key sanitization, and isolated ingress.

### The Ingress Strategy

When operating container instances, port configurations are typically restrictive.
For instance, in the AI Studio environment, only port **3000** is externally routed.
Configuring your Node.js application to bind strictly to \`0.0.0.0:3000\` guarantees safe network routing inside sandboxed environments.

### Hardening Checklists

- **Immutable Runtime Context**: Pin specific package hashes.
- **Client Isolation**: Ensure client-side states use secure cookies to prevent XSS payloads.
- **Environment Separation**: Always store operational tokens in verified environment parameters rather than committing hardcoded values.`,
      category: 'Cybersecurity',
      tags: ['DevOps', 'Security', 'Docker', 'Containers'],
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop',
      author: 'Alex Mercer',
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  const experiences: Experience[] = [
    {
      id: 'exp_1',
      role: 'Principal Solutions Engineer',
      company: 'Quantum Tech Labs',
      location: 'San Francisco, CA (Remote)',
      duration: '2024 - Present',
      description: [
        'Architected real-time telemetry grid rendering millions of virtual nodes.',
        'Hardened core Node.js application APIs, reducing unauthorized write attempts to zero.',
        'Integrated Gemini models to power smart companion sidebars that aid client troubleshooting workflows.',
        'Orchestrated multi-region Cloud deployments with robust, zero-downtime rolling upgrades.'
      ],
      type: 'job',
      order: 1,
      createdAt: new Date().toISOString()
    },
    {
      id: 'exp_2',
      role: 'Lead Full-Stack Builder',
      company: 'Apex Systems',
      location: 'New York, NY',
      duration: '2022 - 2024',
      description: [
        'Developed glassmorphic drag-and-drop dashboard using Framer Motion and state managers.',
        'Created custom local-first synchronization engines to preserve user history offline.',
        'Reduced visual overhead rendering times by 40% via D3 canvas compression techniques.'
      ],
      type: 'job',
      order: 2,
      createdAt: new Date().toISOString()
    },
    {
      id: 'exp_3',
      role: 'B.S. in Computer Science',
      company: 'Pacific Tech Institute',
      location: 'Seattle, WA',
      duration: '2018 - 2022',
      description: [
        'Graduated with honors, focusing on distributed systems and cryptographic patterns.',
        'Designed sandboxed compilers running secure evaluations recursively in node sub-threads.'
      ],
      type: 'education',
      order: 3,
      createdAt: new Date().toISOString()
    }
  ];

  const testimonials: Testimonial[] = [
    {
      id: 'test_1',
      name: 'Sarah Jenkins',
      role: 'VP of Product Eng',
      company: 'Nexis Enterprise',
      feedback: 'Alex bridges the gap between meticulous user-experience craft and robust backend engineering perfectly. Our telemetry dashboard load times fell off a cliff and animations are buttery smooth.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=128&auto=format&fit=crop',
      createdAt: new Date().toISOString()
    },
    {
      id: 'test_2',
      name: 'Marcus Vance',
      role: 'Co-Founder & CTO',
      company: 'Aether Crypto',
      feedback: 'Alex delivered our full-stack container orchestration monitor in record speed. The attention to detail in the custom transitions, typography sizing, and error handlers was stellar.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=128&auto=format&fit=crop',
      createdAt: new Date().toISOString()
    }
  ];

  return {
    users: [defaultAdmin],
    userCredentials: {
      [adminId]: adminHash
    },
    projects,
    blogs,
    testimonials,
    messages: [
      {
        id: 'msg_1',
        name: 'Hiring Committee',
        email: 'recruiter@techgiants.com',
        subject: 'Inquiry: Lead Engineering Role',
        message: 'Hi Alex, we reviewed your Elysian protocol project and want to schedule a brief alignment chat regarding our Core Systems group. Let us know your availability!',
        status: 'unread',
        createdAt: new Date().toISOString()
      }
    ],
    skills,
    experiences,
    services,
    visitorCount: 124
  };
}
