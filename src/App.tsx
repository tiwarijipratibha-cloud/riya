import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, ShieldCheck, Mail, ArrowUpRight, Github, Code2, Layers, Cpu, Radio, AlignJustify, X 
} from 'lucide-react';

import { Project, Blog, Testimonial, Message, Skill, Experience, Service, User } from './types';

// Modular component imports
import CustomCursor from './components/CustomCursor';
import MusicToggle from './components/MusicToggle';
import LoginModal from './components/LoginModal';
import AIChatbot from './components/AIChatbot';
import AdminPanel from './components/AdminPanel';

import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import BlogList from './components/Blog';
import Contact from './components/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  // Auth & Admin panels state
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // UTC clocks
  const [currentTime, setCurrentTime] = useState('');

  // 1. Initial Data Fetching from full-stack REST routes
  const fetchData = async () => {
    try {
      // Record a dynamic page view via the stats endpoint
      const statsResp = await fetch('/api/visitor-stats');
      const statsData = await statsResp.json();
      setStats(statsData);

      const [respProj, respBlog, respTest, respSk, respExp, respSrv] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/blogs'),
        fetch('/api/testimonials'),
        fetch('/api/skills'),
        fetch('/api/experience'),
        fetch('/api/services')
      ]);

      setProjects(await respProj.json());
      setBlogs(await respBlog.json());
      setTestimonials(await respTest.json());
      setSkills(await respSk.json());
      setExperiences(await respExp.json());
      setServices(await respSrv.json());
    } catch (err) {
      console.error('Failed to sync node collections from underlying Express backend:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    // Recover admin token sessions
    const savedToken = localStorage.getItem('op_token');
    const savedUser = localStorage.getItem('op_user');
    if (savedToken && savedUser) {
      try {
        setAdminToken(savedToken);
        setAdminUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('op_token');
        localStorage.removeItem('op_user');
      }
    }

    // Tick clocks
    const syncClock = () => {
      const u = new Date().toUTCString().replace('GMT', 'UTC');
      setCurrentTime(u);
    };
    syncClock();
    const timer = setInterval(syncClock, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLoginSuccess = (token: string, user: User) => {
    setAdminToken(token);
    setAdminUser(user);
    localStorage.setItem('op_token', token);
    localStorage.setItem('op_user', JSON.stringify(user));
    setShowAdminPanel(true);
  };

  const handleLogout = () => {
    setAdminToken(null);
    setAdminUser(null);
    localStorage.removeItem('op_token');
    localStorage.removeItem('op_user');
    setShowAdminPanel(false);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (loading) {
    return (
      <div id="application-loader" className="min-h-screen bg-[#030712] flex flex-col items-center justify-center p-4">
        <div className="relative flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin" />
          <div className="text-center font-mono space-y-1">
            <span className="text-[10px] text-emerald-400 tracking-widest uppercase font-semibold block animate-pulse">Initializing Security Engine</span>
            <span className="text-[9px] text-gray-600 uppercase block font-medium">Binds on localhost:3000...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-gray-205 flex flex-col justify-between selection:bg-emerald-500 selection:text-gray-950 font-sans">
      
      {/* Absolute technical background canvas accents */}
      <CustomCursor />
      <MusicToggle />
      <AIChatbot />

      {/* FIXED NAVIGATION HEADER */}
      <header className="fixed top-0 left-0 w-full z-30 bg-slate-950/75 backdrop-blur-md border-b border-gray-900/80">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between">
          <button
            onClick={() => {
              setShowAdminPanel(false);
              scrollToSection('hero');
            }}
            className="flex items-center gap-2 text-white hover:text-emerald-400 transition-all font-display font-bold text-base tracking-tight clickable"
          >
            <Terminal className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span>MERCER.IO</span>
          </button>

          {/* Desktop Anchor Navigation Link Lists */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('about'); }} className="hover:text-emerald-400 transition-colors clickable">chronicle</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('skills'); }} className="hover:text-emerald-400 transition-colors clickable">matrices</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('projects'); }} className="hover:text-emerald-400 transition-colors clickable">Works</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('services'); }} className="hover:text-emerald-400 transition-colors clickable">Services</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('blog'); }} className="hover:text-emerald-400 transition-colors clickable">Journals</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('contact'); }} className="hover:text-emerald-500 transition-colors clickable">Connectivity</button>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            {adminToken ? (
              <button
                onClick={() => setShowAdminPanel(!showAdminPanel)}
                className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-mono tracking-wider font-bold transition-all flex items-center gap-1.5 border clickable ${
                  showAdminPanel
                    ? 'bg-emerald-500 text-gray-950 border-emerald-500'
                    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25 hover:bg-emerald-500 hover:text-slate-950'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" /> {showAdminPanel ? 'Client View' : 'CMD Console'}
              </button>
            ) : (
              <button
                onClick={() => setIsLoginOpen(true)}
                className="px-3.5 py-1.5 rounded-lg text-[10px] uppercase font-mono tracking-wider font-bold bg-gray-950 border border-gray-800 text-gray-400 hover:text-white hover:border-emerald-500/30 transition-all clickable"
              >
                access_core()
              </button>
            )}

            {/* Mobile menu expansion trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 bg-slate-900 border border-gray-800 text-gray-400 hover:text-white rounded-lg transition-all clickable"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <AlignJustify className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panels expand */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#030712] border-b border-gray-900 px-4 py-4 space-y-3 font-mono text-[11px] uppercase tracking-wider font-bold text-gray-400">
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('about'); }} className="block w-full text-left hover:text-emerald-400 transition-colors py-1">Chronicle</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('skills'); }} className="block w-full text-left hover:text-emerald-400 transition-colors py-1">Matrices</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('projects'); }} className="block w-full text-left hover:text-emerald-400 transition-colors py-1">Works</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('services'); }} className="block w-full text-left hover:text-emerald-400 transition-colors py-1">Services</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('blog'); }} className="block w-full text-left hover:text-emerald-400 transition-colors py-1">Journals</button>
            <button onClick={() => { setShowAdminPanel(false); scrollToSection('contact'); }} className="block w-full text-left hover:text-emerald-500 transition-colors py-1">Connectivity</button>
          </div>
        )}
      </header>

      {/* CORE DISPLAY WINDOW */}
      <main id="main-scroller" className="flex-1 pt-16 max-w-7xl mx-auto w-full px-4 md:px-8">
        
        {showAdminPanel && adminToken && adminUser ? (
          /* Secure admin dashboard layout panel */
          <AdminPanel
            token={adminToken}
            adminUser={adminUser}
            onLogout={handleLogout}
            onRefreshData={fetchData}
          />
        ) : (
          /* Public personal portfolio presentation */
          <div className="space-y-4">
            <Hero stats={stats} onScrollToSection={scrollToSection} />
            <About experiences={experiences} />
            <Skills skills={skills} />
            <Projects projects={projects} />
            <Services services={services} />
            <BlogList blogs={blogs} />
            <Contact />
          </div>
        )}

      </main>

      {/* FOOTER METRICS SYSTEM STATUS */}
      <footer className="border-t border-gray-950 bg-slate-950/40 py-8 px-4 md:px-8 mt-20 text-xs text-gray-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center lg:items-start leading-relaxed gap-1">
            <span className="text-white font-semibold">Alex Mercer // Solutions Architecture</span>
            <span className="text-[10px] text-gray-600">Copyright © 2026. All operations securely backed.</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase font-bold text-gray-600">
            <span className="flex items-center gap-1"><Radio className="w-3.5 h-3.5 text-emerald-400 animate-ping" /> CLOUD STATS: GREEN</span>
            <span className="text-gray-500">{currentTime}</span>
          </div>

          {/* Admin Launcher footer link */}
          <div>
            {!adminToken ? (
              <button
                onClick={() => setIsLoginOpen(true)}
                className="text-[10px] uppercase underline text-emerald-400 hover:text-emerald-300 font-bold tracking-wider clickable"
              >
                Operator Login Override
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-emerald-400">Operator active</span>
                <button onClick={handleLogout} className="text-[10px] uppercase underline text-red-400 hover:text-red-300 clickable">Logout</button>
              </div>
            )}
          </div>

        </div>
      </footer>

      {/* ADMIN RE-LOGIN OVERLAY FORM MODAL */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
