import { useState, useRef, useEffect, FormEvent } from 'react';
import { Bot, X, Send, Sparkles, MessageSquareCode, ArrowDown } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "👋 G'day! I am Alex Mercer's AI Companion, powered by Gemini. Ask me anything about Alex's engineering history, developer portfolio, container workflows, or freelance hire status!"
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const endOfMessagesRef = useRef<HTMLDivElement | null>(null);

  const scrollChatToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollChatToBottom();
      setHasUnread(false);
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const chatHistory = [...messages, userMsg];
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: chatHistory })
      });

      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Generative connection interrupted.');
      }

      setMessages(prev => [...prev, { role: 'assistant', text: data.text }]);
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: `⚠️ connection error: ${err.message || 'The AI pipeline is currently in standby. Make sure GEMINI_API_KEY is configured.'}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const presetQuestions = [
    'What is Alex\'s tech stack?',
    'Show me his featured project',
    'Is he looking for a contract?'
  ];

  return (
    <>
      {/* Floating launcher trigger */}
      <button
        id="ai-chatbot-launcher"
        onClick={() => {
          setIsOpen(!isOpen);
          setHasUnread(false);
        }}
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-gray-950 shadow-2xl transition-all duration-300 hover:scale-105 group glow-emerald clickable"
        title="Open AI Companion"
      >
        {isOpen ? (
          <X className="w-6 h-6 rotate-90 duration-300" />
        ) : (
          <div className="relative">
            <Bot className="w-6 h-6" />
            {hasUnread && (
              <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500 border-2 border-slate-900" />
              </span>
            )}
          </div>
        )}
      </button>

      {/* Slide-over panel */}
      {isOpen && (
        <div
          id="ai-chatbot-panel"
          className="fixed bottom-24 right-6 z-40 w-full max-w-sm h-[500px] rounded-2xl glass-panel border border-emerald-500/30 glow-emerald flex flex-col overflow-hidden animate-[fadeIn_0.25s_ease-out]"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-gray-950/80 border-b border-gray-900 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Bot className="w-5 h-5 text-emerald-400" />
                <span className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
              </div>
              <div>
                <h4 className="text-xs font-display font-bold text-white tracking-tight flex items-center gap-1">
                  MERCER_AI companion
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                </h4>
                <p className="text-[9px] text-gray-500 font-mono uppercase">Grounded Advocate v3.5</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-gray-500 hover:text-white bg-white/5 hover:bg-white/10 transition-all clickable"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Messages block */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs flex flex-col scroll-smooth">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex flex-col max-w-[85%] ${
                  m.role === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <span className="text-[9px] text-gray-500 font-mono mb-1">
                  {m.role === 'user' ? 'visitor_id//' : 'mercer_agent//'}
                </span>
                <div
                  className={`px-3 py-2.5 rounded-xl whitespace-pre-wrap leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-emerald-500 text-gray-950 font-medium rounded-tr-none'
                      : 'bg-gray-900/80 text-gray-200 border border-gray-800 rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex flex-col max-w-[85%] self-start items-start">
                <span className="text-[10px] text-gray-500 font-mono mb-1">mercer_agent//thinking</span>
                <div className="px-3 py-2 bg-gray-900/60 text-emerald-400 border border-emerald-950 rounded-xl rounded-tl-none animate-pulse flex items-center gap-2 font-mono text-[10px]">
                  <MessageSquareCode className="w-3.5 h-3.5 animate-bounce" />
                  Compiling contextual answer...
                </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          {/* Chips suggestions */}
          {messages.length === 1 && (
            <div className="px-4 py-2 bg-gray-950/20 flex flex-wrap gap-1.5 border-t border-gray-900/40">
              {presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="px-2.5 py-1 rounded-full border border-gray-800 hover:border-emerald-500/30 text-[10px] text-gray-400 hover:text-emerald-400 transition-all font-mono leading-none bg-gray-950/40 clickable"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input form */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-gray-950 border-t border-gray-900 flex items-center gap-2"
          >
            <input
              type="text"
              required
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me something about Alex..."
              className="flex-1 px-3 py-2 bg-gray-900 border border-gray-800 rounded-lg text-xs text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 transition-all font-sans"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-900/50 text-gray-950 disabled:text-gray-600 rounded-lg transition-all clickable"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
