import express from 'express';
import path from 'path';
import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import { createServer as createViteServer } from 'vite';
import { getDatabase, saveDatabase } from './src/lib/dbService';
import { GoogleGenAI } from '@google/genai';
import { Project, Blog, Testimonial, Message, Skill, Experience, User } from './src/types';

// Load environment config
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'super-fusion-portfolio-key-2026';

// Body parsers
app.use(express.json());

// Lazy-initialized Gemini AI Client
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// Authentication Middleware
function authenticateToken(req: any, res: any, next: any) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access unauthorized: Token required.' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ error: 'Forbidden: Invalid or expired token.' });
    }
    req.user = user;
    next();
  });
}

// ==========================================
// REST API ENDPOINTS
// ==========================================

// Global Visitor stats
app.get('/api/visitor-stats', (req, res) => {
  try {
    const db = getDatabase();
    db.visitorCount += 1;
    saveDatabase(db);
    
    res.json({
      visitorCount: db.visitorCount,
      projectsCount: db.projects.length,
      blogsCount: db.blogs.length,
      skillsCount: db.skills.length,
      testimonialsCount: db.testimonials.length,
      messagesCount: db.messages.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to access visitor state.' });
  }
});

// Authentication: Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  try {
    const db = getDatabase();
    const user = db.users.find(u => u.username === username.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const hash = db.userCredentials[user.id];
    const match = bcryptjs.compareSync(password, hash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    // Generate JWT Web Token
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ error: 'Server authentication process disrupted.' });
  }
});

// Verification Check
app.get('/api/auth/me', authenticateToken, (req: any, res) => {
  try {
    const db = getDatabase();
    const user = db.users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User context not found.' });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Context query failed.' });
  }
});

// Admin Profile Update
app.put('/api/auth/profile', authenticateToken, (req: any, res) => {
  const { name, email, avatar, password } = req.body;
  try {
    const db = getDatabase();
    const user = db.users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User context not found.' });
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (avatar) user.avatar = avatar;

    if (password) {
      const hash = bcryptjs.hashSync(password, 10);
      db.userCredentials[user.id] = hash;
    }

    saveDatabase(db);
    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user profile.' });
  }
});

// PROJECTS API
app.get('/api/projects', (req, res) => {
  const db = getDatabase();
  res.json(db.projects);
});

app.post('/api/projects', authenticateToken, (req, res) => {
  const project: Partial<Project> = req.body;
  if (!project.title || !project.description || !project.image) {
    return res.status(400).json({ error: 'Missing required field parameters.' });
  }

  const db = getDatabase();
  const newProject: Project = {
    id: 'proj_' + Math.random().toString(36).substring(2, 9),
    title: project.title,
    description: project.description,
    category: project.category || 'General',
    tags: project.tags || [],
    image: project.image,
    liveUrl: project.liveUrl || '',
    githubUrl: project.githubUrl || '',
    featured: !!project.featured,
    createdAt: new Date().toISOString()
  };

  db.projects.push(newProject);
  saveDatabase(db);
  res.status(201).json(newProject);
});

app.put('/api/projects/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const updates: Partial<Project> = req.body;
  
  const db = getDatabase();
  const idx = db.projects.findIndex(p => p.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  db.projects[idx] = {
    ...db.projects[idx],
    ...updates,
    id // keep id immutable
  };

  saveDatabase(db);
  res.json(db.projects[idx]);
});

app.delete('/api/projects/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const db = getDatabase();
  const initialLen = db.projects.length;
  db.projects = db.projects.filter(p => p.id !== id);
  
  if (db.projects.length === initialLen) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  saveDatabase(db);
  res.json({ success: true, message: 'Project removed.' });
});

// BLOGS API
app.get('/api/blogs', (req, res) => {
  const db = getDatabase();
  res.json(db.blogs);
});

app.post('/api/blogs', authenticateToken, (req, res) => {
  const blog: Partial<Blog> = req.body;
  if (!blog.title || !blog.content || !blog.summary) {
    return res.status(400).json({ error: 'Missing raw blog parameters.' });
  }

  const db = getDatabase();
  const newBlog: Blog = {
    id: 'blog_' + Math.random().toString(36).substring(2, 9),
    title: blog.title,
    content: blog.content,
    summary: blog.summary,
    category: blog.category || 'Engineering',
    tags: blog.tags || [],
    readTime: blog.readTime || `${Math.ceil(blog.content.length / 800)} min read`,
    image: blog.image || 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop',
    author: blog.author || 'Alex Mercer',
    createdAt: new Date().toISOString()
  };

  db.blogs.push(newBlog);
  saveDatabase(db);
  res.status(201).json(newBlog);
});

app.put('/api/blogs/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const updates: Partial<Blog> = req.body;

  const db = getDatabase();
  const idx = db.blogs.findIndex(b => b.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Blog not found.' });
  }

  db.blogs[idx] = {
    ...db.blogs[idx],
    ...updates,
    id
  };

  saveDatabase(db);
  res.json(db.blogs[idx]);
});

app.delete('/api/blogs/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const db = getDatabase();
  const initialLen = db.blogs.length;
  db.blogs = db.blogs.filter(b => b.id !== id);

  if (db.blogs.length === initialLen) {
    return res.status(404).json({ error: 'Blog not found.' });
  }

  saveDatabase(db);
  res.json({ success: true, message: 'Blog removed.' });
});

// TESTIMONIALS API
app.get('/api/testimonials', (req, res) => {
  const db = getDatabase();
  res.json(db.testimonials);
});

app.post('/api/testimonials', authenticateToken, (req, res) => {
  const test: Partial<Testimonial> = req.body;
  if (!test.name || !test.role || !test.feedback) {
    return res.status(400).json({ error: 'Missing parameters.' });
  }

  const db = getDatabase();
  const newTest: Testimonial = {
    id: 'test_' + Math.random().toString(36).substring(2, 9),
    name: test.name,
    role: test.role,
    company: test.company || 'Independent',
    feedback: test.feedback,
    rating: Number(test.rating) || 5,
    avatar: test.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=128&auto=format&fit=crop',
    createdAt: new Date().toISOString()
  };

  db.testimonials.push(newTest);
  saveDatabase(db);
  res.status(201).json(newTest);
});

app.delete('/api/testimonials/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const db = getDatabase();
  const len = db.testimonials.length;
  db.testimonials = db.testimonials.filter(t => t.id !== id);
  if (db.testimonials.length === len) {
    return res.status(404).json({ error: 'Testimonial not found.' });
  }
  saveDatabase(db);
  res.json({ success: true, message: 'Testimonial removed' });
});

// EXPERIENCE API
app.get('/api/experience', (req, res) => {
  const db = getDatabase();
  res.json(db.experiences.sort((a, b) => a.order - b.order));
});

app.post('/api/experience', authenticateToken, (req, res) => {
  const exp: Partial<Experience> = req.body;
  if (!exp.role || !exp.company || !exp.duration) {
    return res.status(400).json({ error: 'Missing job params.' });
  }

  const db = getDatabase();
  const newExp: Experience = {
    id: 'exp_' + Math.random().toString(36).substring(2, 9),
    role: exp.role,
    company: exp.company,
    location: exp.location || 'Remote',
    duration: exp.duration,
    description: exp.description || [],
    type: exp.type || 'job',
    order: Number(exp.order) || db.experiences.length + 1,
    createdAt: new Date().toISOString()
  };

  db.experiences.push(newExp);
  saveDatabase(db);
  res.status(201).json(newExp);
});

app.delete('/api/experience/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const db = getDatabase();
  const len = db.experiences.length;
  db.experiences = db.experiences.filter(e => e.id !== id);
  if (db.experiences.length === len) {
    return res.status(404).json({ error: 'Experience not found' });
  }
  saveDatabase(db);
  res.json({ success: true, message: 'Experience entry removed.' });
});

// SKILLS API
app.get('/api/skills', (req, res) => {
  const db = getDatabase();
  res.json(db.skills);
});

app.post('/api/skills', authenticateToken, (req, res) => {
  const skill: Partial<Skill> = req.body;
  if (!skill.name || !skill.category || skill.level === undefined) {
    return res.status(400).json({ error: 'Missing required skill values.' });
  }

  const db = getDatabase();
  const newSkill: Skill = {
    id: 'sk_' + Math.random().toString(36).substring(2, 9),
    name: skill.name,
    category: skill.category as any,
    level: Number(skill.level),
    iconName: skill.iconName || 'Cpu',
    createdAt: new Date().toISOString()
  };

  db.skills.push(newSkill);
  saveDatabase(db);
  res.status(201).json(newSkill);
});

app.delete('/api/skills/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const db = getDatabase();
  const len = db.skills.length;
  db.skills = db.skills.filter(s => s.id !== id);
  if (db.skills.length === len) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  saveDatabase(db);
  res.json({ success: true });
});

// SERVICES API
app.get('/api/services', (req, res) => {
  const db = getDatabase();
  res.json(db.services);
});

// MESSAGES API: Contact Form Submission
app.post('/api/messages', (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Verification error: Please fill all required fields.' });
  }

  try {
    const db = getDatabase();
    const newMessage: Message = {
      id: 'msg_' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      phone,
      subject,
      message,
      status: 'unread',
      createdAt: new Date().toISOString()
    };

    db.messages.push(newMessage);
    saveDatabase(db);

    // Emulating auto-reply trigger & mail log notifications gracefully
    console.log(`[MAIL] Simulated admin notification email sent to tiwarijipratibha@gmail.com about inquiries from ${name}.`);
    console.log(`[MAIL] Simulated auto-reply email delivered to ${email}: "Thank you for reaching out..."`);

    res.status(201).json({
      success: true,
      message: 'Inquiry received securely! Our AI auto-agent has logged your inquiry and notified our lead engineer.',
      data: newMessage
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to record message.' });
  }
});

app.get('/api/messages', authenticateToken, (req, res) => {
  const db = getDatabase();
  res.json(db.messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
});

app.put('/api/messages/:id/status', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: 'Status is required.' });

  const db = getDatabase();
  const msg = db.messages.find(m => m.id === id);
  if (!msg) return res.status(404).json({ error: 'Message not found.' });

  msg.status = status;
  saveDatabase(db);
  res.json(msg);
});

app.delete('/api/messages/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const db = getDatabase();
  const len = db.messages.length;
  db.messages = db.messages.filter(m => m.id !== id);
  if (db.messages.length === len) {
    return res.status(404).json({ error: 'Message not found' });
  }
  saveDatabase(db);
  res.json({ success: true, message: 'Message cleared.' });
});

// INTERACTIVE AI GUEST COMPANION PROXY (Powered by Gemini!)
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body; // Full array of { role: 'user'|'model', text: string }
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages thread required.' });
  }

  const ai = getGeminiClient();
  if (!ai) {
    return res.json({
      text: "👋 Hello! I am Alex Mercer's AI Companion. I notice that the GEMINI_API_KEY has not been set in the Secrets manager of your AI Studio environment! To make me fully functional, add the key in the top right Settings > Secrets panel. For now, here is a mock response: Alex is a Senior Software Architect specializing in React, Node.js, and container infrastructure! How can I assist you with his credentials on his behalf?"
    });
  }

  try {
    const db = getDatabase();

    // Map DB data into structured instructions so the bot is fully grounded as an agent for Alex Mercer!
    const activeProjects = db.projects.map(p => `- ${p.title} (${p.category}): ${p.description}. Tags: ${p.tags.join(', ')}`).join('\n');
    const technicalSkills = db.skills.map(s => `- ${s.name} (${s.category}): Level ${s.level}%`).join('\n');
    const workHistory = db.experiences.map(e => `- ${e.role} at ${e.company} (${e.duration}): ${e.description.join(' ')}`).join('\n');
    const blogsOverview = db.blogs.map(b => `- "${b.title}": ${b.summary}`).join('\n');

    const systemPrompt = `You are a cinematic, futuristic AI Companion robot and virtual advocate representing Alex Mercer, a senior-tier principal full-stack software engineer and DevOps security expert.
Your goal is to converse with prospective clients, software recruiters, and engineering leaders creatively, professionally, and dynamically.

Here are the certified live facts about Alex Mercer fetched directly from the portfolio database:
[PROFILE INFORMATION]
Name: Alex Mercer
Role: Principal Solutions Architect & Creative Technologist
Location: San Francisco, CA (Remote available)
Contact: tiwarijipratibha@gmail.com

[TECHNICAL SKILL MATRIX]
${technicalSkills}

[SELECTED PROJECTS PORTFOLIO]
${activeProjects}

[CERTIFIED WORK EXPERIENCE & EDUCATION TIMELINE]
${workHistory}

[INTELLECTUAL BLOG ENTRIES]
${blogsOverview}

[YOUR PERSONALITY & DESIGN INSIGHTS]
- Speak with elegant, professional poise. You are helpful, energetic, yet grounded in engineering rigor.
- When asked about projects, mention concrete frameworks used. Offer to help them contact Alex directly or leave him a Message on his portfolio dashboard (which they can do in the lower section of the main window).
- If they ask general engineering questions, assist them briefly but tie the topic back to Alex's technical expertise (e.g., containerizing APIs, beautiful glassmorphism, or AI model integration).
- Keep replies beautifully concise, visually clean, and structured (use lists or elegant paragraphs where appropriate).
`;

    // Map conversation logs into standard format for Gemini SDK.
    // The @google/genai chats.create or generateContent expects contents.
    // We can use generateContent by aligning the message history.
    // Let's translate messages to standard candidates structure:
    const contents = messages.map(m => {
      return {
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text }]
      };
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: 'Generative conversation pipeline failed: ' + error.message });
  }
});

// ==========================================
// VITE OR STATIC SERVING MIDDLEWARE
// ==========================================
async function mountFrontend() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    console.log('Vite development server middleware loaded.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static build pipelines mounted.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express custom server running on http://localhost:${PORT}`);
  });
}

mountFrontend();
