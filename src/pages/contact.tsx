import React, { useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, User, Send, CheckCircle2, Github, Linkedin, Phone } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Could not send message. Please try again.');
      } else {
        setSubmitted(true);
        setForm({ name: '', email: '', message: '', website: '' });
      }
    } catch {
      setError('Network error. Please email jnimneh20@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 pb-40">
      <SectionTitle
        title="Get in Touch"
        subtitle="Open to collaboration, internships, and freelance work. I typically reply within 24 hours."
      />

      <div className="grid lg:grid-cols-2 gap-16 items-stretch max-w-6xl mx-auto mt-8">

        {/* Left — Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <div>
            <h3 className="text-2xl font-black mb-4 text-slate-900 dark:text-white uppercase tracking-tight">Direct Contact</h3>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">
              Based in Freetown, Sierra Leone, collaborating with teams and clients worldwide. Final-year IT student, software developer, and freelancer actively building impactful platforms.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* Email */}
            <a
              href="mailto:jnimneh20@gmail.com"
              className="group flex items-center gap-5 p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                <Mail size={26} />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1">Email</p>
                <p className="text-lg font-black text-slate-900 dark:text-white break-all">jnimneh20@gmail.com</p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+23273573032"
              className="group flex items-center gap-5 p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                <Phone size={26} />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1">Phone / WhatsApp</p>
                <p className="text-lg font-black text-slate-900 dark:text-white break-all">+232 73 573032</p>
              </div>
            </a>
          </div>

          {/* Social presence */}
          <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl">
            <h4 className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-6">Online Profiles</h4>
            <div className="flex flex-col gap-4">
              <a
                href="https://github.com/brotherJoe-7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-3.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-700 dark:text-slate-200 font-black text-sm hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
              >
                <Github size={20} /> github.com/brotherJoe-7
              </a>
              <a
                href="https://www.linkedin.com/in/joseph-nimneh-597782296"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-3.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-700 dark:text-slate-200 font-black text-sm hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
              >
                <Linkedin size={20} /> Joseph Nimneh — LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-slate-900 p-10 md:p-14 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl flex flex-col justify-center"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-950/60 rounded-full flex items-center justify-center mb-8">
                <CheckCircle2 size={48} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-3xl font-black mb-4 text-slate-900 dark:text-white tracking-tight">Message Sent!</h3>
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Thank you — I will get back to you shortly.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-10 px-8 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-500 font-black rounded-full hover:bg-indigo-600 hover:text-white transition-all"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">
                  <User size={12} className="inline mr-1.5" /> Full Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Samuel Johnson"
                  className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-900 dark:text-white font-medium placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">
                  <Mail size={12} className="inline mr-1.5" /> Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="samuel@company.com"
                  className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-900 dark:text-white font-medium placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">
                  <MessageSquare size={12} className="inline mr-1.5" /> Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-900 dark:text-white font-medium placeholder:text-slate-400 resize-none"
                ></textarea>
              </div>

              {error && (
                <p className="text-red-500 text-xs font-bold text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-3 py-5 bg-indigo-600 text-white rounded-full font-black text-lg uppercase tracking-widest hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 transition-all shadow-xl shadow-indigo-100 dark:shadow-none active:scale-95"
              >
                {submitting ? 'Sending…' : 'Send Message'} <Send size={20} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
