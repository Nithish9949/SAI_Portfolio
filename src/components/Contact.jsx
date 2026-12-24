import { useState } from 'react';
import { Mail, Phone, Linkedin, ExternalLink, Send, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState('');
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({ name: '', subject: '', message: '' });

  const handleCopy = (value, key) => {
    navigator.clipboard?.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Hi ${personal.shortName},\n\n${form.message}\n\nBest regards,\n${form.name}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}&su=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    const opened = window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    if (!opened) {
      const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      setStatus('Email app opened. Complete the send there.');
      return;
    }

    setStatus('Gmail draft opened. Add the sender and press Send.');
  };

  const copyDraft = async () => {
    const draft = `To: ${personal.email}\nSubject: ${form.subject}\n\n${form.message}\n\nBest regards,\n${form.name}`;

    try {
      await navigator.clipboard.writeText(draft);
      setCopied('draft');
      setStatus('Email draft copied to clipboard.');
      setTimeout(() => setCopied(''), 2000);
    } catch {
      setStatus('Clipboard access was blocked. Copy the fields manually.');
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-6 sm:p-10 lg:p-12 border border-emerald-500/25 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
                06 // Pavilion Lounge
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Let&apos;s Connect Beyond the Boundary
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Looking for an enthusiastic entry-level software developer who pairs solid fundamentals in Python, Java, and MySQL with a team-first mindset? Let&apos;s start a conversation.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-obsidian/80 border border-slate-800">
                  <a href={`mailto:${personal.email}`} className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">Email</span>
                      <span className="block text-sm font-medium text-white truncate">{personal.email}</span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(personal.email, 'email')}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-800 text-slate-200 hover:bg-emerald-500 hover:text-slate-950 transition-colors shrink-0 inline-flex items-center gap-1"
                  >
                    {copied === 'email' ? <><Check className="w-3.5 h-3.5" />Copied</> : 'Copy'}
                  </button>
                </div>

                {personal.phone && (
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-obsidian/80 border border-slate-800">
                    <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">Phone</span>
                        <span className="block text-sm font-medium text-white">{personal.phone}</span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(personal.phone, 'phone')}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-800 text-slate-200 hover:bg-emerald-500 hover:text-slate-950 transition-colors shrink-0 inline-flex items-center gap-1"
                    >
                      {copied === 'phone' ? <><Check className="w-3.5 h-3.5" />Copied</> : 'Copy'}
                    </button>
                  </div>
                )}

                {personal.linkedin && (
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-obsidian/80 border border-slate-800 hover:border-emerald-500/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-sky-500/15 flex items-center justify-center shrink-0">
                        <Linkedin className="w-4 h-4 text-sky-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">LinkedIn</span>
                        <span className="block text-sm font-medium text-white truncate group-hover:text-emerald-300">
                          {personal.linkedin.replace('https://www.', '')}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 shrink-0" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-obsidian/75 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                  <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">Quick Pitch</span>
                  <span className="text-xs text-slate-400">Opens a Gmail draft</span>
                </div>
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-slate-300 mb-1.5">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter or Teammate Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stadium border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-xs font-medium text-slate-300 mb-1.5">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Entry-Level Software Engineering Opportunity"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stadium border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-slate-300 mb-1.5">Message</label>
                  <textarea
                    id="message"
                    rows={3}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Hi Sai Nithish, I'd love to discuss..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stadium border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Open Gmail Draft
                </button>
                <button
                  type="button"
                  onClick={copyDraft}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-700 bg-slate-900/60 text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
                >
                  {copied === 'draft' ? <><Check className="w-4 h-4" />Draft Copied</> : 'Copy Email Draft'}
                </button>
                {status && (
                  <p role="status" className="text-center text-xs text-emerald-300">
                    {status}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
