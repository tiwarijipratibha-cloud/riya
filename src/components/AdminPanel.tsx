import { useState, useEffect, FormEvent } from 'react';
import { 
  BarChart3, Code2, BookOpen, MessagesSquare, Award, History, HeartHandshake, LogOut, Trash2, CheckCircle, 
  Plus, Sparkles, Database, RefreshCw, Layers, ShieldCheck, Mail, Calendar, Eye
} from 'lucide-react';
import { Project, Blog, Testimonial, Message, Skill, Experience, User } from '../types';

interface AdminPanelProps {
  token: string;
  adminUser: User;
  onLogout: () => void;
  onRefreshData: () => void;
}

export default function AdminPanel({ token, adminUser, onLogout, onRefreshData }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'blogs' | 'messages' | 'skills' | 'experiences'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Creation Forms State
  const [newProj, setNewProj] = useState({ title: '', description: '', category: '', tags: '', image: '', liveUrl: '', githubUrl: '', featured: false });
  const [newBlog, setNewBlog] = useState({ title: '', summary: '', content: '', category: '', tags: '', image: '' });
  const [newSkill, setNewSkill] = useState({ name: '', category: 'frontend', level: 80, iconName: 'Cpu' });
  const [newExp, setNewExp] = useState({ role: '', company: '', location: '', duration: '', description: '', type: 'job' as any, order: 1 });

  const fetchStatsAndCollections = async () => {
    setLoading(true);
    setError('');
    try {
      const respStats = await fetch('/api/visitor-stats');
      const dataStats = await respStats.json();
      setStats(dataStats);

      const [respProj, respBlog, respTest, respMsg, respSk, respExp] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/blogs'),
        fetch('/api/testimonials'),
        fetch('/api/messages', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/skills'),
        fetch('/api/experience')
      ]);

      setProjects(await respProj.json());
      setBlogs(await respBlog.json());
      setTestimonials(await respTest.json());
      setMessages(await respMsg.json());
      setSkills(await respSk.json());
      setExperiences(await respExp.json());
    } catch (err) {
      setError('Failed to fetch full-stack database logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatsAndCollections();
  }, [token]);

  const handleActionCompleted = (msg: string) => {
    setSuccess(msg);
    fetchStatsAndCollections();
    onRefreshData();
    setTimeout(() => setSuccess(''), 4000);
  };

  // 1. Projects deletion & addition
  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const resp = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...newProj,
          tags: newProj.tags.split(',').map(t => t.trim()).filter(Boolean)
        })
      });
      if (!resp.ok) throw new Error('Create failure');
      setNewProj({ title: '', description: '', category: '', tags: '', image: '', liveUrl: '', githubUrl: '', featured: false });
      handleActionCompleted('Project added successfully to remote nodes!');
    } catch (err: any) {
      setError(err.message || 'Operation failed.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Permanently remove this file trace?')) return;
    try {
      const resp = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!resp.ok) throw new Error('Delete failure');
      handleActionCompleted('Project compiled metadata removed.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 2. Blogs deletion & addition
  const handleAddBlog = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const resp = await fetch('/api/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...newBlog,
          tags: newBlog.tags.split(',').map(t => t.trim()).filter(Boolean)
        })
      });
      if (!resp.ok) throw new Error('Create failure');
      setNewBlog({ title: '', summary: '', content: '', category: '', tags: '', image: '' });
      handleActionCompleted('Blog published successfully!');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Remove blog?')) return;
    try {
      const resp = await fetch(`/api/blogs/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!resp.ok) throw new Error('Delete failure');
      handleActionCompleted('Blog entry wiped.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 3. Skills creation & deletion
  const handleAddSkill = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const resp = await fetch('/api/skills', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newSkill)
      });
      if (!resp.ok) throw new Error('Action failed');
      setNewSkill({ name: '', category: 'frontend', level: 80, iconName: 'Cpu' });
      handleActionCompleted('Skill matrix parameter added.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    try {
      const resp = await fetch(`/api/skills/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!resp.ok) throw new Error('Action failed');
      handleActionCompleted('Skill metric isolated.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 4. Experiences creation & deletion
  const handleAddExperience = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const resp = await fetch('/api/experience', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...newExp,
          description: newExp.description.split('\n').map(d => d.trim()).filter(Boolean)
        })
      });
      if (!resp.ok) throw new Error('Action failed');
      setNewExp({ role: '', company: '', location: '', duration: '', description: '', type: 'job', order: 1 });
      handleActionCompleted('Career milestone saved to cloud ledgers.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    try {
      const resp = await fetch(`/api/experience/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!resp.ok) throw new Error('Action failed');
      handleActionCompleted('Career entry wiped.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 5. Action status on Contact Messages
  const handleToggleMessageState = async (id: string, current: string) => {
    try {
      const nextStatus = current === 'unread' ? 'read' : 'replied';
      const resp = await fetch(`/api/messages/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: nextStatus })
      });
      if (!resp.ok) throw new Error('Action failed');
      handleActionCompleted(`Inquiry state updated strictly to: ${nextStatus}`);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm('Clear this inquiry trace?')) return;
    try {
      const resp = await fetch(`/api/messages/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!resp.ok) throw new Error('Action failed');
      handleActionCompleted('Message cleared from inbox server.');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div id="admin-panel" className="relative w-full py-12 px-4 md:px-8 mt-12 bg-slate-950/60 rounded-3xl border border-gray-900 overflow-hidden animate-[fadeIn_0.5s_ease-out]">
      
      {/* Absolute decorative header element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-indigo-500" />

      {/* Control panel header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-display font-bold text-white tracking-tight">Operator Command Center</h2>
            <span className="px-2.5 py-0.5 rounded text-[9px] font-mono uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> ADMIN CORE
            </span>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-1">Logged as: {adminUser?.name} ({adminUser?.email})</p>
        </div>
        
        <div className="flex items-center gap-2.5 self-end">
          <button
            onClick={fetchStatsAndCollections}
            className="p-2 bg-gray-900 border border-gray-850 hover:border-emerald-500/30 text-gray-400 hover:text-emerald-400 rounded-lg transition-all flex items-center gap-1.5 font-mono text-xs clickable"
            title="Reload server states"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Sync DB
          </button>
          <button
            onClick={onLogout}
            className="px-3.5 py-2 bg-red-500/10 border border-red-500/25 hover:bg-red-500 hover:text-gray-950 text-red-400 rounded-lg transition-all flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider clickable"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout Core
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 mb-6 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-mono flex items-center justify-between animate-pulse">
          <span>❌ Error: {error}</span>
          <button onClick={() => setError('')} className="text-red-300 font-sans hover:text-white">close</button>
        </div>
      )}

      {success && (
        <div className="p-3 mb-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-mono flex items-center justify-between">
          <span>🛡️ Node Sync: {success}</span>
          <button onClick={() => setSuccess('')} className="text-emerald-300 font-sans hover:text-white">close</button>
        </div>
      )}

      {/* Grid Tabs Navigation */}
      <div className="flex flex-wrap gap-1.5 border-b border-gray-900 pb-3 mb-8">
        {[
          { id: 'overview', label: 'Telemetry Overview', icon: BarChart3 },
          { id: 'projects', label: 'Manage Projects', icon: Code2 },
          { id: 'blogs', label: 'Manage Blogs', icon: BookOpen },
          { id: 'messages', label: 'Live Inbox', icon: MessagesSquare },
          { id: 'skills', label: 'Skill Matrices', icon: Award },
          { id: 'experiences', label: 'Career Milestones', icon: History }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-2 clickable ${
              activeTab === tab.id
                ? 'bg-emerald-500 text-gray-950 shadow-md shadow-emerald-500/10'
                : 'text-gray-400 bg-gray-950/40 hover:text-white hover:bg-gray-900 border border-transparent hover:border-gray-800'
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="text-center py-16 text-xs text-emerald-400 font-mono flex flex-col items-center justify-center gap-2 animate-pulse">
          <Database className="w-6 h-6 animate-spin" />
          Synchronizing file-system persistent states...
        </div>
      )}

      {/* TAB 1: OVERVIEW */}
      {!loading && activeTab === 'overview' && stats && (
        <div className="space-y-8 animate-[fadeIn_0.35s_ease-out]">
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { label: 'Total Visits', val: stats.visitorCount, icon: Eye, color: 'text-blue-400' },
              { label: 'Repository Projects', val: stats.projectsCount, icon: Code2, color: 'text-emerald-400' },
              { label: 'Blog Posts', val: stats.blogsCount, icon: BookOpen, color: 'text-purple-400' },
              { label: 'Customer Testimonials', val: stats.testimonialsCount, icon: HeartHandshake, color: 'text-pink-400' },
              { label: 'Inquiries Logged', val: stats.messagesCount, icon: MessagesSquare, color: 'text-orange-400' },
              { label: 'Tuned Skills', val: stats.skillsCount, icon: Award, color: 'text-yellow-400' }
            ].map((card, idx) => (
              <div key={idx} className="glass-card p-4 rounded-xl flex flex-col justify-between">
                <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider font-semibold">{card.label}</span>
                <div className="flex items-end justify-between mt-3">
                  <span className="text-2xl font-display font-bold text-white tracking-tight">{card.val}</span>
                  <card.icon className={`w-5 h-5 ${card.color}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Server Specifications */}
            <div className="glass-card p-5 rounded-xl space-y-3">
              <h4 className="text-sm font-display font-semibold text-white tracking-tight flex items-center gap-2 border-b border-gray-900 pb-2">
                <Layers className="w-4 h-4 text-emerald-400" /> Live Applet Metadata
              </h4>
              <ul className="text-xs space-y-2 text-gray-400 font-mono">
                <li className="flex justify-between"><span>Node runtime:</span> <span className="text-white">v22.x LTS</span></li>
                <li className="flex justify-between"><span>Primary Port bind:</span> <span className="text-white">0.0.0.0:3000 (Proxy in)</span></li>
                <li className="flex justify-between"><span>Database:</span> <span className="text-emerald-400">Persistent file-system JSON stream</span></li>
                <li className="flex justify-between"><span>API Key Status:</span> <span className={process.env.GEMINI_API_KEY ? 'text-emerald-400' : 'text-yellow-500'}>{process.env.GEMINI_API_KEY ? 'active (server-side secrets)' : 'key unattached'}</span></li>
                <li className="flex justify-between"><span>Session Engine:</span> <span className="text-blue-400">JWT (RSA signed client-cache)</span></li>
              </ul>
            </div>

            {/* Quick Actions overview */}
            <div className="glass-card p-5 rounded-xl space-y-4">
              <h4 className="text-sm font-display font-semibold text-white tracking-tight border-b border-gray-900 pb-2">
                Quick Command Cheat sheet
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed font-mono">
                Changes compiled in this dashboard immediately affect the portfolio views!
                To test, add a dynamic project card, navigate to the Projects tab, and view the live DOM rerender. Or chat with the Gemini AI Companion under the right floating launcher - it fetches these exact updates during conversations!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANAGE PROJECTS */}
      {!loading && activeTab === 'projects' && (
        <div className="space-y-8 animate-[fadeIn_0.35s_ease-out]">
          <form onSubmit={handleAddProject} className="glass-card p-5 rounded-xl space-y-4">
            <h4 className="text-sm font-display font-semibold text-emerald-400 tracking-tight flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Provision New Project Node
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                required
                placeholder="Title (e.g., Infinite Quantum Mesh)"
                value={newProj.title}
                onChange={e => setNewProj({ ...newProj, title: e.target.value })}
                className="px-3.py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              <input
                type="text"
                required
                placeholder="Category (e.g., Cloud DevOps)"
                value={newProj.category}
                onChange={e => setNewProj({ ...newProj, category: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              <input
                type="text"
                required
                placeholder="Tags (comma-separated, e.g., React, Go, JWT)"
                value={newProj.tags}
                onChange={e => setNewProj({ ...newProj, tags: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="url"
                required
                placeholder="Image URL (Unsplash or local path)"
                value={newProj.image}
                onChange={e => setNewProj({ ...newProj, image: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white col-span-1 md:col-span-2"
              />
              <label className="flex items-center gap-2 text-xs text-gray-300 font-mono px-3">
                <input
                  type="checkbox"
                  checked={newProj.featured}
                  onChange={e => setNewProj({ ...newProj, featured: e.target.checked })}
                  className="rounded border-gray-800 text-emerald-500 focus:ring-emerald-500 bg-gray-950"
                /> Featured Project Showcase
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="url"
                placeholder="Live Demo URL"
                value={newProj.liveUrl}
                onChange={e => setNewProj({ ...newProj, liveUrl: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              <input
                type="url"
                placeholder="GitHub Repo URL"
                value={newProj.githubUrl}
                onChange={e => setNewProj({ ...newProj, githubUrl: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
            </div>

            <textarea
              required
              rows={2}
              placeholder="Short card description summarizing technical hurdles solved."
              value={newProj.description}
              onChange={e => setNewProj({ ...newProj, description: e.target.value })}
              className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
            />

            <button type="submit" className="px-5 py-2 bg-emerald-500 hover:bg-emerald-450 text-gray-950 text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center gap-1">
              Publish Project
            </button>
          </form>

          {/* Existing Projects List */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-mono text-gray-500 tracking-wider">Active Portfolio Nodes ({projects.length})</h4>
            <div className="grid grid-cols-1 gap-3">
              {projects.map(p => (
                <div key={p.id} className="p-3.5 rounded-xl bg-gray-950/40 border border-gray-900 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} className="w-12 h-12 object-cover rounded-lg bg-gray-900 border border-gray-800" />
                    <div>
                      <h5 className="text-xs font-display font-bold text-white flex items-center gap-1.5">
                        {p.title}
                        {p.featured && <span className="text-[8px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1 py-0.5 rounded uppercase">Featured</span>}
                      </h5>
                      <p className="text-[10px] text-gray-500 font-mono">{p.category} | {p.tags.join(', ')}</p>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteProject(p.id)} className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all clickable">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MANAGE BLOGS */}
      {!loading && activeTab === 'blogs' && (
        <div className="space-y-8 animate-[fadeIn_0.35s_ease-out]">
          <form onSubmit={handleAddBlog} className="glass-card p-5 rounded-xl space-y-4">
            <h4 className="text-sm font-display font-semibold text-emerald-400 tracking-tight flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Broadcast Intelligent Journal
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                required
                placeholder="Title (e.g., Microservice Hardening)"
                value={newBlog.title}
                onChange={e => setNewBlog({ ...newBlog, title: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              <input
                type="text"
                required
                placeholder="Category (e.g., Cybersecurity)"
                value={newBlog.category}
                onChange={e => setNewBlog({ ...newBlog, category: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              <input
                type="text"
                required
                placeholder="Tags (comma-separated, e.g., Docker, Linux)"
                value={newBlog.tags}
                onChange={e => setNewBlog({ ...newBlog, tags: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
            </div>

            <textarea
              required
              rows={2}
              placeholder="Short preview summary displayed on the card deck..."
              value={newBlog.summary}
              onChange={e => setNewBlog({ ...newBlog, summary: e.target.value })}
              className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
            />

            <textarea
              required
              rows={5}
              placeholder="Markdown Blog Content (supports ## headers, lists, code nodes)..."
              value={newBlog.content}
              onChange={e => setNewBlog({ ...newBlog, content: e.target.value })}
              className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white font-mono"
            />

            <input
              type="url"
              required
              placeholder="Splash Image URL"
              value={newBlog.image}
              onChange={e => setNewBlog({ ...newBlog, image: e.target.value })}
              className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
            />

            <button type="submit" className="px-5 py-2 bg-emerald-500 hover:bg-emerald-450 text-gray-950 text-xs font-mono font-bold uppercase rounded-lg transition-all">
              Publish Article
            </button>
          </form>

          {/* Existing Blogs List */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase font-mono text-gray-500 tracking-wider">Active Journals ({blogs.length})</h4>
            <div className="grid grid-cols-1 gap-3">
              {blogs.map(b => (
                <div key={b.id} className="p-3.5 rounded-xl bg-gray-950/40 border border-gray-900 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={b.image} className="w-12 h-12 object-cover rounded-lg bg-gray-900 border border-gray-800" />
                    <div>
                      <h5 className="text-xs font-display font-medium text-white">{b.title}</h5>
                      <p className="text-[10px] text-gray-500 font-mono">{b.category} | Created {new Date(b.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteBlog(b.id)} className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all clickable">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: LIVE INBOX */}
      {!loading && activeTab === 'messages' && (
        <div className="space-y-4 animate-[fadeIn_0.35s_ease-out]">
          <h4 className="text-xs uppercase font-mono text-gray-500 tracking-wider">Visitor Contact inquiries ({messages.length})</h4>
          {messages.length === 0 ? (
            <div className="text-center py-12 glass-card rounded-xl text-gray-500 text-xs font-mono">
              Inbox empty. No client telemetry logged yet.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map(m => (
                <div key={m.id} className={`p-4 rounded-xl border transition-all ${
                  m.status === 'unread' ? 'bg-emerald-500/5 border-emerald-500/25 glow-emerald' : 'bg-gray-950/30 border-gray-900'
                }`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-display font-bold text-white">{m.name}</span>
                        <span className="text-[10px] uppercase font-mono text-gray-500">{m.email}</span>
                      </div>
                      <h5 className="text-xs font-semibold text-gray-300 mt-1 flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-emerald-400" /> Subject: {m.subject}
                      </h5>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleMessageState(m.id, m.status)}
                        className={`px-2 py-1 rounded text-[9px] font-mono uppercase transition-all clickable border ${
                          m.status === 'unread' 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500 hover:text-gray-950'
                            : 'bg-gray-900 border-gray-800 text-gray-500 hover:text-white'
                        }`}
                      >
                        {m.status === 'unread' ? 'Mark Read' : 'Replied'}
                      </button>
                      <button onClick={() => handleDeleteMessage(m.id)} className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all clickable">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 mt-3 whitespace-pre-wrap leading-relaxed bg-gray-950/40 p-3 rounded-lg border border-gray-900/60 font-mono">
                    {m.message}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[10px] text-gray-500 font-mono">
                    <span>Phone: {m.phone || 'n/a'}</span>
                    <span>Received: {new Date(m.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: SKILLS MATRICES */}
      {!loading && activeTab === 'skills' && (
        <div className="space-y-8 animate-[fadeIn_0.35s_ease-out]">
          <form onSubmit={handleAddSkill} className="glass-card p-5 rounded-xl space-y-4">
            <h4 className="text-sm font-display font-semibold text-emerald-400 tracking-tight flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Inject Skill Configuration
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                required
                placeholder="Skill Name (e.g., Kubernetes)"
                value={newSkill.name}
                onChange={e => setNewSkill({ ...newSkill, name: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              
              <select
                value={newSkill.category}
                onChange={e => setNewSkill({ ...newSkill, category: e.target.value as any })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              >
                <option value="frontend">Frontend Stack</option>
                <option value="backend">Backend stack</option>
                <option value="devops">DevOps & Cloud Systems</option>
                <option value="tools">Tools & Architecture</option>
              </select>

              <div className="flex items-center gap-2 px-3">
                <span className="text-xs font-mono text-gray-400 font-semibold uppercase">Proficiency {newSkill.level}%</span>
                <input
                  type="range"
                  min="30"
                  max="100"
                  value={newSkill.level}
                  onChange={e => setNewSkill({ ...newSkill, level: Number(e.target.value) })}
                  className="flex-1 accent-emerald-500 h-1 rounded-lg"
                />
              </div>

              <input
                type="text"
                placeholder="Lucide Icon (e.g., Server, Lock)"
                value={newSkill.iconName}
                onChange={e => setNewSkill({ ...newSkill, iconName: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
            </div>

            <button type="submit" className="px-5 py-2 bg-emerald-500 hover:bg-emerald-450 text-gray-950 text-xs font-mono font-bold uppercase rounded-lg transition-all">
              Add Parameter
            </button>
          </form>

          {/* Existing skills list split by categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['frontend', 'backend', 'devops', 'tools'].map(cat => {
              const filtered = skills.filter(s => s.category === cat);
              return (
                <div key={cat} className="glass-card p-4 rounded-xl space-y-3">
                  <h4 className="text-xs uppercase font-mono text-emerald-400 font-bold border-b border-gray-900 pb-1.5">{cat} Stacks</h4>
                  <div className="space-y-1.5">
                    {filtered.map(s => (
                      <div key={s.id} className="flex items-center justify-between gap-4 p-2.5 rounded-lg bg-gray-950/20 hover:bg-gray-950/60 border border-gray-900/60 transition-all text-xs">
                        <span className="font-semibold text-white font-display">{s.name} ({s.level}%)</span>
                        <button onClick={() => handleDeleteSkill(s.id)} className="text-gray-500 hover:text-red-400 transition-all clickable">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 6: CAREER MILESTONES */}
      {!loading && activeTab === 'experiences' && (
        <div className="space-y-8 animate-[fadeIn_0.35s_ease-out]">
          <form onSubmit={handleAddExperience} className="glass-card p-5 rounded-xl space-y-4">
            <h4 className="text-sm font-display font-semibold text-emerald-400 tracking-tight flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Log Career / Education Milestone
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                required
                placeholder="Role / Degree (e.g., Sr. Systems Engineer)"
                value={newExp.role}
                onChange={e => setNewExp({ ...newExp, role: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              <input
                type="text"
                required
                placeholder="Company / Institution"
                value={newExp.company}
                onChange={e => setNewExp({ ...newExp, company: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
              <input
                type="text"
                required
                placeholder="Timeline Duration (e.g., 2024 - Present)"
                value={newExp.duration}
                onChange={e => setNewExp({ ...newExp, duration: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Location (e.g., Seattle, WA)"
                value={newExp.location}
                onChange={e => setNewExp({ ...newExp, location: e.target.value })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white col-span-1 md:col-span-2"
              />
              <select
                value={newExp.type}
                onChange={e => setNewExp({ ...newExp, type: e.target.value as any })}
                className="px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white font-mono"
              >
                <option value="job">Professional Experience</option>
                <option value="internship">Internship Detail</option>
                <option value="education">Academic Certification</option>
              </select>
            </div>

            <textarea
              required
              rows={3}
              placeholder="Detailed description points (write each achievement bullet point on a separate newline)..."
              value={newExp.description}
              onChange={e => setNewExp({ ...newExp, description: e.target.value })}
              className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-xs text-white font-sans"
            />

            <button type="submit" className="px-5 py-2 bg-emerald-500 hover:bg-emerald-450 text-gray-950 text-xs font-mono font-bold uppercase rounded-lg transition-all">
              Record Milestone
            </button>
          </form>

          {/* Existing Milestones List */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-mono text-gray-500 tracking-wider">Active Timeline Entries ({experiences.length})</h4>
            <div className="space-y-2">
              {experiences.map(e => (
                <div key={e.id} className="p-3.5 rounded-xl bg-gray-950/40 border border-gray-900 flex items-center justify-between gap-4">
                  <div>
                    <h5 className="text-xs font-display font-bold text-white flex items-center gap-1.5">
                      {e.role} @ {e.company}
                      <span className="text-[8px] bg-slate-900 px-1 py-0.5 rounded text-gray-400 capitalize">{e.type}</span>
                    </h5>
                    <p className="text-[10px] text-gray-500 font-mono">{e.duration} | {e.location}</p>
                  </div>
                  <button onClick={() => handleDeleteExperience(e.id)} className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all clickable">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
