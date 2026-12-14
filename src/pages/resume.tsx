import React from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Linkedin, Github, ExternalLink, MapPin, Phone,
  Award, Briefcase, GraduationCap, Users, Zap, Globe, Quote, Shield, Code2, UserCheck
} from 'lucide-react';
import Link from 'next/link';

const JosephResume = () => {
  const achievements = [
    "Consistent 'A' grade academic record & recognized for technical leadership in the IT department",
    'Freshman of the Year (Campus Gospel Award)',
    'Campus Evangelist of the Year (Campus Gospel Award)',
  ];

  const technicalSkills = [
    {
      label: 'Software Development',
      items: 'React.js, Next.js, Node.js, Express.js, FastAPI, Python, RESTful APIs, Tailwind CSS, HTML5, CSS3',
    },
    {
      label: 'Cybersecurity & Infrastructure',
      items: 'Vulnerability Assessment, Sandboxed Environment Testing, JWT Authentication, Secure Network Protocols, Kali Linux (VirtualBox Home Lab)',
    },
    {
      label: 'Databases & Tools',
      items: 'MySQL, MongoDB, PostgreSQL, Git & GitHub, Docker Containerization, Vercel Deployment, Microsoft Excel',
    },
  ];

  const keyProjects = [
    {
      title: 'AI-Powered School Administration System — Multi-Tenant SaaS Platform',
      stack: 'React.js, Node.js, Express, MySQL',
      liveUrl: 'https://school-administration-system.vercel.app/',
      githubUrl: 'https://github.com/brotherJoe-7/school-administration-system',
      bullets: [
        'Architected and engineered a secure, multi-tenant Software-as-a-Service (SaaS) framework to streamline institutional administration.',
        'Integrated an AI assistant utility allowing administrative end-users to automate complex day-to-day scheduling and operational workflows.',
        'Developed backend modules to automate institutional payroll processing and designed relational MySQL schemas to partition data securely across separate school tenants.',
      ],
    },
    {
      title: 'Salone Market Hub — Multi-Vendor E-Commerce Platform',
      stack: 'React.js, Node.js, Express, MongoDB, Tailwind CSS',
      liveUrl: 'https://web-khaki-nu-16.vercel.app/',
      githubUrl: 'https://github.com/brotherJoe-7',
      bullets: [
        'Architected a scalable multi-vendor e-commerce platform featuring separate secure Admin and Seller operational dashboards.',
        'Deployed an AI-driven product discovery engine, enabling end-users to search, filter, and surface target products using conversational queries.',
        'Implemented secure user state management using JWT authentication protocols and integrated the WhatsApp API for automated transaction notifications.',
      ],
    },
    {
      title: 'ResilioCheck — Automated Code Review Tool (Final Year Capstone)',
      stack: 'Python, Docker, Next.js, Bash Scripting',
      liveUrl: 'https://resiliocheck.com',
      githubUrl: 'https://github.com/brotherJoe-7/resiliocheck-core',
      bullets: [
        'Engineered an automated code analysis tool that programmatically parses local directories, GitHub repositories, and URLs to detect security vulnerabilities and logic flaws.',
        'Utilized Docker containers to deploy secure environment sandboxing, enabling safe execution of automated code fixes and real-time patch validations.',
      ],
    },
    {
      title: 'Aramata — AI-Driven Web Architecture & CV Builder',
      stack: 'React.js, Node.js, Tailwind CSS',
      liveUrl: 'https://aramata.vercel.app/',
      githubUrl: 'https://github.com/brotherJoe-7/Aramata',
      bullets: [
        'Designed and engineered a scalable web application featuring an integrated AI layout assistant that guides users through programmatically generating custom portfolios and professional resumes.',
      ],
    },
  ];

  const experience = [
    {
      role: 'Personal & Operational Assistant to the CEO',
      company: 'BCA & CTI Ltd (Office of Dr. Modupe Taylor-Pearce)',
      note: 'Dr. Taylor-Pearce serves as Vice President of the Sierra Leone Chamber of Commerce, Industry and Agriculture (SLCCIA).',
      period: 'Jan 2023 — Present',
      bullets: [
        'Executive Support: Entrusted with executing ad-hoc operational projects, specialized document preparation, and cross-functional data tracking using advanced Excel workflows.',
        'AV & Technical Logistics: Supervised the complete audio-visual configurations and network infrastructure for high-profile monthly Business Breakfast Meetings, coordinating global digital broadcasts via Zoom.',
      ],
    },
    {
      role: 'Freelance Web Developer',
      company: 'Self-Employed · Freetown, Sierra Leone',
      period: '2024 — Present',
      bullets: [
        'Contracted independently to design and deploy production-ready web platforms for local small businesses and community initiatives, including the Limkokwing Christian Fellowship outreach website.',
      ],
    },
  ];

  const hackathons = [
    {
      title: 'Civic AI Hackathon',
      description:
        'Architected a civic feedback system enabling citizens to report utility and road issues (water, electricity, roads) via WhatsApp during Sierra Leone civic celebrations.',
      icon: <Globe size={20} className="text-indigo-500" />,
    },
    {
      title: 'Campus AI Hackathon',
      description:
        'Collaborated on a smart crop monitoring system measuring soil humidity, water levels, and air quality.',
      icon: <Zap size={20} className="text-amber-500" />,
    },
  ];

  const leadership = [
    {
      role: 'President',
      org: 'Limkokwing Christian Fellowship',
      period: '2025 — 2026',
      desc: 'Chaired executive student committees, directed operations, managed student welfare allocations, and coordinated weekly campus assemblies for 200+ fellowship members.',
    },
    {
      role: 'Leader',
      org: 'The School of Wisdom',
      period: 'Global Initiative',
      desc: 'Collaborating with pastors and leaders internationally on mentorship and community development.',
    },
  ];

  const references = [
    {
      name: 'Dr. Modupe Taylor-Pearce',
      title: 'CEO, BCA & CTI Ltd | Vice President, SLCCIA',
      contact: 'Contact details available upon request',
    },
    {
      name: 'Mr. Oluwatossin B. Ayorinde',
      title: 'Head of Department (HOD), IT Department, LUCT',
      contact: '+232 78 149136',
    },
  ];

  const cardBase =
    'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-8 shadow-sm transition-colors duration-300';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-20 px-4 sm:px-6 transition-colors duration-500">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* ── Header Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${cardBase} flex flex-col md:flex-row justify-between items-center gap-8`}
        >
          <div className="text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tighter mb-2">
              Joseph Nimneh
            </h1>
            <p className="text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-[0.18em] text-xs sm:text-sm mb-5">
              Final-Year IT Student · Full-Stack Developer · Cybersecurity &amp; AI
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-wider">
                <MapPin size={15} className="text-indigo-500" /> Freetown, Sierra Leone
              </span>
              <a href="tel:+23273573032"
                className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold text-xs uppercase tracking-wider transition-colors">
                <Phone size={15} /> +232 73 573032
              </a>
              <a href="mailto:jnimneh20@gmail.com"
                className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold text-xs uppercase tracking-wider transition-colors">
                <Mail size={15} /> jnimneh20@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/joseph-nimneh-597782296" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold text-xs uppercase tracking-wider transition-colors">
                <Linkedin size={15} /> LinkedIn
              </a>
              <a href="https://github.com/brotherJoe-7" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold text-xs uppercase tracking-wider transition-colors">
                <Github size={15} /> GitHub
              </a>
            </div>
          </div>
          <a
            href="/Joseph_Nimneh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/20 dark:shadow-indigo-900/40 active:scale-95 whitespace-nowrap"
          >
            <ExternalLink size={20} /> View Full PDF
          </a>
        </motion.div>

        {/* ── Professional Summary ── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900 dark:bg-slate-900 border border-slate-800 rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
          <Quote className="absolute top-6 right-8 text-white/10 w-20 h-20" />
          <div className="relative z-10">
            <h2 className="text-indigo-400 font-black uppercase tracking-[0.25em] text-[10px] mb-4">Professional Summary</h2>
            <p className="text-base md:text-lg font-medium leading-relaxed text-slate-200">
              Distinguished, top-tier Final-Year Information Technology student with a documented track record of academic excellence and over three years of executive operational support experience. Accomplished software developer specializing in secure full-stack architecture, relational database management, and sandboxed cybersecurity environment analysis. A proven student community leader equipped with strong computational logic and the technical acumen required for high-impact full-time associate pipelines and engineering tracks.
            </p>
          </div>
        </motion.section>

        {/* ── Grid Layout ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Left Column */}
          <div className="md:col-span-1 space-y-8">

            {/* Education */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-6 text-indigo-600 dark:text-indigo-400">
                <GraduationCap size={22} />
                <h2 className="font-black uppercase tracking-widest text-xs">Education</h2>
              </div>
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-white leading-snug">
                  BSc (Hons) in Information Technology
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                  Limkokwing University of Creative Technology, Sierra Leone
                </p>
                <p className="text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest">
                  Expected Graduation: 2027
                </p>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  <p><strong className="text-slate-700 dark:text-slate-200">Coursework:</strong> Data Structures &amp; Algorithms, Database Management Systems, Object-Oriented Programming (OOP), Data Communications &amp; Networking.</p>
                </div>
              </div>
            </motion.section>

            {/* Core Technical Skills */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-6 text-indigo-600 dark:text-indigo-400">
                <Shield size={22} />
                <h2 className="font-black uppercase tracking-widest text-xs">Core Technical Skills</h2>
              </div>
              <div className="space-y-5">
                {technicalSkills.map((group) => (
                  <div key={group.label}>
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white mb-1.5">
                      {group.label}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                      {group.items}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Honors */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-6 text-indigo-600 dark:text-indigo-400">
                <Award size={22} />
                <h2 className="font-black uppercase tracking-widest text-xs">Honors &amp; Standing</h2>
              </div>
              <ul className="space-y-4">
                {achievements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm font-medium leading-relaxed">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* References */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-6 text-indigo-600 dark:text-indigo-400">
                <UserCheck size={22} />
                <h2 className="font-black uppercase tracking-widest text-xs">References</h2>
              </div>
              <div className="space-y-5">
                {references.map((ref) => (
                  <div key={ref.name} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700/60">
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">{ref.name}</h3>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">{ref.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{ref.contact}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Right Column */}
          <div className="md:col-span-2 space-y-8">

            {/* Work & Operational Experience */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-8 text-indigo-600 dark:text-indigo-400">
                <Briefcase size={22} />
                <h2 className="font-black uppercase tracking-widest text-xs">Work &amp; Operational Experience</h2>
              </div>
              <div className="space-y-8">
                {experience.map((exp, i) => (
                  <div key={i} className="relative pl-8 border-l-2 border-slate-100 dark:border-slate-800">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white dark:border-slate-900 shadow-sm" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">{exp.role}</h3>
                      <span className="text-[11px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">{exp.period}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-wider mb-2">{exp.company}</p>
                    {exp.note && (
                      <p className="text-slate-400 dark:text-slate-500 text-xs italic mb-3">{exp.note}</p>
                    )}
                    <ul className="space-y-2">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-medium">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Key Technical Projects */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className={cardBase}
            >
              <div className="flex items-center justify-between gap-3 mb-8">
                <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400">
                  <Code2 size={22} />
                  <h2 className="font-black uppercase tracking-widest text-xs">Key Technical Projects</h2>
                </div>
                <Link href="/projects" className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:underline">
                  View All ↗
                </Link>
              </div>
              <div className="space-y-6">
                {keyProjects.map((proj, i) => (
                  <div key={i} className="p-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/70 rounded-2xl">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-black text-slate-900 dark:text-white text-sm sm:text-base">{proj.title}</h3>
                      <div className="flex items-center gap-3 text-xs font-bold">
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline">Live Demo</a>
                        <span className="text-slate-300 dark:text-slate-600">•</span>
                        <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline">GitHub</a>
                      </div>
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-wider text-indigo-600/80 dark:text-indigo-400/80 mb-3">
                      Stack: {proj.stack}
                    </p>
                    <ul className="space-y-1.5">
                      {proj.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Hackathons */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-8 text-indigo-600 dark:text-indigo-400">
                <Zap size={22} />
                <h2 className="font-black uppercase tracking-widest text-xs">Hackathon Participations</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hackathons.map((hack, i) => (
                  <div key={i} className="p-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors">
                    <div className="mb-4">{hack.icon}</div>
                    <h3 className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-sm mb-2">{hack.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed font-medium">{hack.description}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Leadership */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className={cardBase}
            >
              <div className="flex items-center gap-3 mb-8 text-indigo-600 dark:text-indigo-400">
                <Users size={22} />
                <h2 className="font-black uppercase tracking-widest text-xs">Leadership &amp; Community Service</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {leadership.map((lead, i) => (
                  <div key={i} className="p-5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl">
                    <h3 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-tight mb-1">{lead.role}</h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.1em] text-[10px] mb-2">{lead.org}</p>
                    <p className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-widest mb-3">{lead.period}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed">{lead.desc}</p>
                  </div>
                ))}
              </div>
            </motion.section>

          </div>
        </div>
      </div>
    </div>
  );
};

export default JosephResume;
