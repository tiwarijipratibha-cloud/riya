import { useState, useMemo } from 'react';
import { Search, Calendar, User, Clock, ChevronRight, X, Sparkles, BookOpen } from 'lucide-react';
import { Blog } from '../types';

interface BlogProps {
  blogs: Blog[];
}

// Custom lightweight Markdown-to-HTML parser function to style posts beautifully
function parseMarkdown(md: string) {
  const lines = md.split('\n');
  let insideCode = false;
  let codeBlockContent: string[] = [];

  return lines.map((line, idx) => {
    // 1. Code Block logic
    if (line.trim().startsWith('```')) {
      if (insideCode) {
        insideCode = false;
        const completeCode = codeBlockContent.join('\n');
        codeBlockContent = [];
        return (
          <pre key={idx} className="bg-gray-950 p-4 rounded-xl border border-gray-900 overflow-x-auto text-xs font-mono text-emerald-400 my-4 leading-relaxed">
            <code>{completeCode}</code>
          </pre>
        );
      } else {
        insideCode = true;
        return null;
      }
    }

    if (insideCode) {
      codeBlockContent.push(line);
      return null;
    }

    // 2. Headings (##)
    if (line.trim().startsWith('## ')) {
      return (
        <h3 key={idx} className="text-base sm:text-lg font-display font-semibold text-white tracking-tight mt-6 mb-3">
          {line.replace('## ', '').trim()}
        </h3>
      );
    }
    // (###)
    if (line.trim().startsWith('### ')) {
      return (
        <h4 key={idx} className="text-sm font-display font-semibold text-emerald-400 tracking-tight mt-4 mb-2">
          {line.replace('### ', '').trim()}
        </h4>
      );
    }

    // 3. Bullet list items
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      const cleanText = line.trim().replace(/^[-*]\s+/, '');
      return (
        <li key={idx} className="text-xs text-gray-300 ml-4 pl-1 list-disc font-sans leading-relaxed my-1.5 marker:text-emerald-500">
          {cleanText}
        </li>
      );
    }

    // 4. Ordered lists (1., 2.)
    if (/^\d+\.\s+/.test(line.trim())) {
      const cleanText = line.trim().replace(/^\d+\.\s+/, '');
      return (
        <li key={idx} className="text-xs text-gray-300 ml-4 pl-1 list-decimal font-sans leading-relaxed my-1.5">
          {cleanText}
        </li>
      );
    }

    // Empty lines translate to spacers
    if (!line.trim()) {
      return <div key={idx} className="h-4" />;
    }

    // Normal text lines with inline replacements: **bold**
    let formattedText = line;
    // Simple bold regex replacement
    formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Simple inline code replacement
    formattedText = formattedText.replace(/`(.*?)`/g, '<code class="bg-gray-950 px-1.5 py-0.5 rounded text-emerald-400 font-mono text-[11px] border border-gray-900">$1</code>');

    return (
      <p 
        key={idx} 
        className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans font-normal my-2"
        dangerouslySetInnerHTML={{ __html: formattedText }}
      />
    );
  }).filter(Boolean);
}

export default function BlogList({ blogs }: BlogProps) {
  const [query, setQuery] = useState('');
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  // Filter journals dynamically
  const filteredBlogs = useMemo(() => {
    return blogs.filter(b => {
      const matchText = (b.title + b.summary + b.category + b.tags.join(' ')).toLowerCase();
      return matchText.includes(query.toLowerCase());
    });
  }, [blogs, query]);

  return (
    <section id="blog" className="py-20 max-w-6xl mx-auto px-4 border-t border-gray-950 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Structural header with query deck */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold uppercase block mb-1">INTELLECTUAL BROADCASTS</span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Elysian Engineering Journals</h2>
          <p className="text-xs text-gray-500 font-mono mt-1">LATEST RESEARCH & SECOPS CASE STUDIES</p>
        </div>

        {/* High-end query inputs bar */}
        <div className="relative w-full max-w-xs self-start md:self-end">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search titles, skills, hash badges..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-950/60 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-all font-mono"
          />
        </div>
      </div>

      {filteredBlogs.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-900 rounded-2xl text-xs text-gray-500 font-mono bg-gray-950/25">
          No engineering logs match query context: "{query}"
        </div>
      ) : (
        /* Blogs Grid Deck */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="glass-card rounded-2xl overflow-hidden flex flex-col md:flex-row border border-gray-900/40 relative group transition-all"
            >
              {/* Left cover Splash Image */}
              <div className="relative w-full md:w-2/5 aspect-square md:aspect-auto overflow-hidden bg-gray-900 border-b md:border-b-0 md:border-r border-gray-900/60 shrink-0">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[8px] font-mono tracking-wider bg-gray-950/80 backdrop-blur text-emerald-400 border border-emerald-500/10 font-bold uppercase">
                  {blog.category}
                </span>
              </div>

              {/* Right content logs */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta indices */}
                  <div className="flex items-center gap-3 text-[9px] text-gray-500 font-mono mb-2.5">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(blog.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {blog.readTime}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-display font-medium text-white tracking-tight line-clamp-2 leading-snug group-hover:text-emerald-400 transition-colors">
                    {blog.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 leading-relaxed font-sans mt-2 line-clamp-3">
                    {blog.summary}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-4">
                    {blog.tags.map((tag, idx) => (
                      <span key={idx} className="text-[9px] font-mono text-gray-500">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-900/30 mt-5 flex items-center justify-between">
                  <span className="text-[9px] uppercase font-mono text-gray-500 flex items-center gap-0.5"><User className="w-3 h-3" /> {blog.author}</span>
                  
                  <button
                    onClick={() => setSelectedBlog(blog)}
                    className="text-[10px] uppercase font-mono text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5 transition-all clickable"
                  >
                    Deploy Reader <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* DETAILED ARTICLE READER OVERLAY */}
      {selectedBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <div
            onClick={() => setSelectedBlog(null)}
            className="absolute inset-0 bg-gray-950/90 backdrop-blur-md"
          />

          {/* Reader Core */}
          <div className="relative w-full max-w-2xl p-6 sm:p-8 rounded-2xl glass-panel border border-emerald-500/25 max-h-[90vh] overflow-y-auto text-left m-2">
            
            {/* Header bar controls */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span className="text-[9px] uppercase font-mono text-gray-500 tracking-wider font-semibold">
                  {selectedBlog.category} // BROADCAST_{selectedBlog.id}
                </span>
              </div>
              <button
                onClick={() => setSelectedBlog(null)}
                className="p-1 px-2 text-gray-500 hover:text-white bg-white/5 hover:bg-white/10 transition-all rounded text-[10px] font-mono uppercase border border-transparent hover:border-gray-800 clickable"
              >
                Exit Reader
              </button>
            </div>

            {/* Splash image banner */}
            <img src={selectedBlog.image} className="w-full aspect-video object-cover rounded-xl mb-6 border border-gray-950 bg-gray-900 shadow-xl" />

            <div className="space-y-4">
              {/* Meta metrics */}
              <div className="flex flex-wrap items-center gap-4 text-[10px] text-gray-500 font-mono pb-2 border-b border-gray-900/60">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-emerald-400" /> Published {new Date(selectedBlog.createdAt).toLocaleDateString()}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-emerald-400" /> {selectedBlog.readTime}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-emerald-450" /> {selectedBlog.author}</span>
              </div>

              <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight mb-4">
                {selectedBlog.title}
              </h1>

              {/* Parsed Body */}
              <div className="space-y-1.5 leading-relaxed">
                {parseMarkdown(selectedBlog.content)}
              </div>

              {/* Tag badges */}
              <div className="flex flex-wrap gap-1.5 pt-6 border-t border-gray-900/40 mt-8">
                {selectedBlog.tags.map((tag, i) => (
                  <span key={i} className="text-[10px] font-mono text-gray-400 bg-gray-950 border border-gray-900 px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
