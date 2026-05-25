import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, ShieldAlert, Cpu } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const resp = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Server rejected submission payload.');
      }

      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      setError(err.message || 'Transmission failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 max-w-6xl mx-auto px-4 border-t border-gray-950 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Structural header */}
      <div className="mb-12">
        <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold uppercase block mb-1">TRANSMISSION LINK</span>
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Establish Connectivity</h2>
        <p className="text-xs text-gray-500 font-mono mt-1">SECURE ENCRYPTED INQUIRY PIPELINE // AUTO-ROUTED TO ADMIN TELEMETRY</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Metadata Contacts Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-3xl rounded-full" />
            <h3 className="text-sm font-display font-bold text-white tracking-tight mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400 animate-pulse" /> Coordinates & Decryption
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 text-xs font-sans">
                <div className="p-2.5 rounded-xl bg-gray-950/80 border border-gray-900 text-emerald-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-mono block">Primary Mail Ingress</span>
                  <a href="mailto:tiwarijipratibha@gmail.com" className="text-gray-300 hover:text-emerald-400 transition-colors font-mono">
                    tiwarijipratibha@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 text-xs font-sans">
                <div className="p-2.5 rounded-xl bg-gray-950/80 border border-gray-900 text-emerald-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-mono block">Direct Dial Comms</span>
                  <span className="text-gray-300 font-mono">+1 (415) 555-0192</span>
                </div>
              </div>

              <div className="flex items-start gap-4 text-xs font-sans">
                <div className="p-2.5 rounded-xl bg-gray-950/80 border border-gray-900 text-emerald-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-mono block">Operational Core</span>
                  <span className="text-gray-300">San Francisco Bay Area, CA (Remote)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 border border-dashed border-gray-900 rounded-2xl bg-gray-950/20 text-xs text-gray-400 leading-relaxed font-mono">
            🛡️ Security note: Submitting questions locks them into an offline file-backed datastore accessible only by Alex Mercer. Form data parses strictly, resisting XSS injections.
          </div>
        </div>

        {/* Right: Dynamic Interactive Form Column */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="glass-card p-6 sm:p-8 rounded-2xl relative space-y-4 overflow-hidden"
              >
                {/* Soft glow asset */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[100px] rounded-full" />

                <div className="flex items-center gap-2 mb-2">
                  <Send className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-display font-bold text-white uppercase tracking-tight">Broadcasting Payload Form</h3>
                </div>

                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-mono rounded-lg flex items-center gap-2 animate-pulse">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-mono mb-1.5 font-semibold">Your Name <span className="text-emerald-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3 py-2 bg-gray-950/60 border border-gray-900 rounded-lg text-xs text-white placeholder-gray-750 focus:outline-none focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-mono mb-1.5 font-semibold">Email Ingress <span className="text-emerald-500">*</span></label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@enterprise.com"
                      className="w-full px-3 py-2 bg-gray-950/60 border border-gray-900 rounded-lg text-xs text-white placeholder-gray-750 focus:outline-none focus:border-emerald-500 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-mono mb-1.5 font-semibold">Phone (Optional)</label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (415) 555-0199"
                      className="w-full px-3 py-2 bg-gray-950/60 border border-gray-900 rounded-lg text-xs text-white placeholder-gray-750 focus:outline-none focus:border-emerald-500 transition-all font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-mono mb-1.5 font-semibold">Subject Matter <span className="text-emerald-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Consulting inquiry"
                      className="w-full px-3 py-2 bg-gray-950/60 border border-gray-900 rounded-lg text-xs text-white placeholder-gray-750 focus:outline-none focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-500 font-mono mb-1.5 font-semibold">Your Message <span className="text-emerald-500">*</span></label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your timelines, tech stacks, and alignment opportunities..."
                    className="w-full px-3 py-2 bg-gray-950/60 border border-gray-900 rounded-lg text-xs text-white placeholder-gray-750 focus:outline-none focus:border-emerald-500 transition-all font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-900/60 text-gray-950 disabled:text-gray-500 font-mono font-bold tracking-wider text-xs uppercase rounded-lg transition-all shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center gap-1.5 clickable"
                >
                  {loading ? 'Routing Transmission...' : 'Transmit Payload'}
                </button>
              </motion.form>
            ) : (
              /* Success Anim card */
              <motion.div
                key="success-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-8 sm:p-12 text-center rounded-2xl relative overflow-hidden flex flex-col items-center justify-center glow-emerald border-emerald-500/20"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[80px] rounded-full" />
                
                <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/25 rounded-full flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <h3 className="text-lg font-display font-bold text-white tracking-tight leading-none mb-3">Transmission Successful</h3>
                
                <p className="max-w-md mx-auto text-xs text-gray-400 leading-relaxed font-mono">
                  Your message has bypassed local firewalls, registered securely into our database registry, and dispatched an email summary notification to the principal architect!
                </p>

                <p className="max-w-md mx-auto text-xs text-emerald-400 font-mono mt-4 leading-relaxed font-bold">
                  Simulated mail relays to tiwarijipratibha@gmail.com triggered successfully.
                </p>

                <button
                  onClick={() => setSuccess(false)}
                  className="px-6 py-2 bg-emerald-500 text-gray-950 rounded-lg text-xs font-mono font-bold uppercase mt-8 hover:bg-emerald-400 transition-all clickable"
                >
                  New Transmission
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </section>
  );
}
