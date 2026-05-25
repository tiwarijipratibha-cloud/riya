import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Twitter, ChevronDown, Terminal, Binary, ExternalLink, Download } from 'lucide-react';

interface HeroProps {
  stats: any;
  onScrollToSection: (id: string) => void;
}

export default function Hero({ stats, onScrollToSection }: HeroProps) {
  const [typedText, setTypedText] = useState('');
  const [typingIdx, setTypingIdx] = useState(0);
  const fullSpec = "BUILDING COGNITIVE WEBSYSTEMS & ZERO-TRUST DEVSEC PIPELINES";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 1. Typing effect
  useEffect(() => {
    if (typingIdx < fullSpec.length) {
      const timeout = setTimeout(() => {
        setTypedText(prev => prev + fullSpec[typingIdx]);
        setTypingIdx(prev => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    } else {
      // Loop reset
      const timeout = setTimeout(() => {
        setTypedText('');
        setTypingIdx(0);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [typingIdx]);

  // 2. Animated node particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = 550);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = 550;
    };
    window.addEventListener('resize', handleResize);

    const dots: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    for (let i = 0; i < 45; i++) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 1
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.02)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and draw particles
      dots.forEach((dot, index) => {
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > height) dot.vy *= -1;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fillStyle = index % 2 === 0 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(59, 130, 246, 0.15)';
        ctx.fill();

        // Connect near dots
        for (let j = index + 1; j < dots.length; j++) {
          const other = dots[j];
          const dist = Math.hypot(dot.x - other.x, dot.y - other.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.12 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animFrame = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-[640px] flex flex-col justify-center items-center py-16 overflow-hidden">
      
      {/* Absolute canvas nodes context */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Extreme light overlay meshes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 blur-[150px] rounded-full z-0" />

      {/* Main text container */}
      <div className="relative z-10 text-center max-w-4xl px-4 space-y-6">
        
        {/* Dynamic telemetry state indicator */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-emerald-500/10 text-[9px] font-mono tracking-wider text-emerald-400 capitalize bg-emerald-950/20"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          ACTIVE CONSOLE PORTFOLIO // VISITS: {stats?.visitorCount || '124'}
        </motion.div>

        {/* Big high-end main display heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-none">
          Alex Mercer
          <span className="block mt-1 bg-gradient-to-r from-emerald-400 via-emerald-300 to-blue-400 bg-clip-text text-transparent">
            Solutions Architect
          </span>
        </h1>

        {/* Typist system sequence bar */}
        <div className="h-6 flex items-center justify-center">
          <p className="font-mono text-[10px] sm:text-xs text-emerald-400 tracking-widest font-semibold flex items-center gap-2">
            <span className="text-gray-600">&gt;&gt;</span>
            {typedText}
            <span className="w-1.5 h-4 bg-emerald-400 rounded-sm animate-pulse ml-1" />
          </p>
        </div>

        {/* Narrative bio */}
        <p className="max-w-xl mx-auto text-sm text-gray-400 leading-relaxed font-sans">
          Designing high-performance full-stack web architectures, server-hosted Gemini interfaces, and robust DevSecOps horizontal container pipelines.
        </p>

        {/* Call to arms CTA cluster */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <button
            onClick={() => onScrollToSection('contact')}
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-gray-950 text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all shadow-lg hover:shadow-emerald-500/10 flex items-center gap-2 clickable"
          >
            <Terminal className="w-4 h-4" /> Initialize Inquiry
          </button>
          <button
            onClick={() => onScrollToSection('projects')}
            className="px-6 py-2.5 bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-emerald-500/20 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 clickable"
          >
            <Binary className="w-4 h-4" /> Browse Projects
          </button>

          {/* High-end real resume action */}
          <a
            href="https://images.unsplash.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-blue-500/5 hover:bg-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 text-blue-400 hover:text-white text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 clickable"
          >
            <Download className="w-4 h-4" /> CV.Download()
          </a>
        </div>

        {/* Tech links banner */}
        <div className="flex justify-center items-center gap-4.5 pt-8 text-gray-500 hover:text-gray-400">
          {[
            { icon: Github, link: 'https://github.com', label: 'GitHub' },
            { icon: Linkedin, link: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: Twitter, link: 'https://twitter.com', label: 'Twitter' },
            { icon: Mail, link: 'mailto:tiwarijipratibha@gmail.com', label: 'Email' }
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2.5 rounded-lg border border-transparent hover:border-gray-800 hover:bg-gray-950/40 transition-all clickable text-gray-500 hover:text-emerald-400"
              title={social.label}
            >
              <social.icon className="w-4 h-4 transition-transform group-hover:scale-110" />
            </a>
          ))}
        </div>

      </div>

      {/* Floating scroll guide */}
      <div className="absolute bottom-6 flex flex-col items-center justify-center text-gray-600 animate-bounce">
        <span className="text-[9px] font-mono uppercase tracking-widest mb-1 font-semibold">Scroll down</span>
        <ChevronDown className="w-4 h-4" />
      </div>

    </section>
  );
}
