export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  problem?: string;
  solution?: string;
  keyFeatures?: string[];
  results?: string;
}

export const projects: Project[] = [
  {
    id: "resiliocheck",
    title: "ResilioCheck AI",
    description: "An automated code review and security auditing platform (Final Year Capstone) that parses local directories, GitHub repositories, and live URLs to detect vulnerabilities, leaked secrets, and logic flaws, then tests safe fixes inside Docker sandboxes and opens ready-to-merge PRs.",
    tags: [
      "Python", "Docker", "Next.js", "Bash Scripting",
      "Cybersecurity", "AI Code Review", "GitHub API", "Sandboxing",
    ],
    image: "/projects/resiliocheck.png",
    liveUrl: "https://resiliocheck.com",
    githubUrl: "https://github.com/brotherJoe-7/resiliocheck-core",
    featured: true,
    problem: "Developers and small teams often ship hidden security vulnerabilities, exposed credentials, and subtle logic flaws because manual security audits are slow and specialized AppSec tools are complex to configure.",
    solution: "Engineered an automated security and code-review engine combining static analysis, AI-powered plain-English risk explanations, and Docker-sandboxed patch verification that generates ready-to-merge GitHub Pull Requests.",
    keyFeatures: [
      "Programmatically scans local directories, GitHub repositories, and live HTTPS websites for vulnerabilities and misconfigurations.",
      "Docker container sandboxing for safe execution of automated code fixes and real-time patch validation.",
      "Plain-English risk explanations with actionable remediation steps and automated GitHub PR creation.",
      "Detects leaked API keys, exposed passwords, unsafe user inputs, and weak security headers early."
    ],
    results: "Delivered a production-grade cybersecurity capstone tool demonstrating end-to-end automated vulnerability detection and sandboxed remediation."
  },
  {
    id: "aramata",
    title: "Aramata — AI Web & CV Builder",
    description: "An AI-driven web architecture, resume builder, and digital marketplace platform featuring an integrated AI layout assistant that guides users through generating custom portfolios, launching live apps instantly, and exporting professional resumes to PDF/PNG/SVG.",
    tags: [
      "React.js", "Node.js", "Tailwind CSS", "AI Layout Assistant",
      "Resume Builder", "Web Architecture", "Marketplace",
    ],
    image: "/projects/aramata.png",
    liveUrl: "https://aramata.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7/Aramata",
    featured: true,
    problem: "Students, freelancers, and early-career professionals struggle to quickly assemble polished portfolios, professional CVs, and live web demos without spending weeks on design and deployment.",
    solution: "Built a unified AI-powered workspace where users prompt an integrated assistant to design websites, craft ATS-friendly resumes, publish live links instantly, and showcase or trade projects in a built-in marketplace.",
    keyFeatures: [
      "Conversational AI assistant that programmatically generates custom web layouts and resume content.",
      "Built-in Resume Builder supporting instant export to PDF, PNG, and SVG formats.",
      "Instant live-link publishing for every generated website and portfolio.",
      "Integrated project marketplace enabling creators to publish and share live demos."
    ],
    results: "Streamlined portfolio and CV creation into a single, intuitive AI workflow with instant shareable deployments."
  },
  {
    id: "school-administration-system",
    title: "SchoolSaaS — AI School Administration",
    description: "A secure, multi-tenant SaaS operating system for modern schools. Combines an AI assistant for automating day-to-day scheduling and administrative workflows with automated payroll processing and tenant-partitioned relational MySQL schemas.",
    tags: [
      "React.js", "Node.js", "Express.js", "MySQL",
      "Multi-Tenant SaaS", "AI Assistant", "Payroll Automation",
    ],
    image: "/projects/school-admin.png",
    liveUrl: "https://school-administration-system.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7/school-administration-system",
    featured: true,
    problem: "Many schools still rely on fragmented spreadsheets and manual paperwork for student records, staff payroll, and scheduling, leading to administrative bottlenecks and data-isolation risks.",
    solution: "Architected a unified, multi-tenant SaaS platform with strict relational MySQL data partitioning per institution, paired with automated payroll modules and an AI administrative assistant.",
    keyFeatures: [
      "Secure multi-tenant SaaS architecture isolating institutional data across separate school tenants in MySQL.",
      "Integrated AI assistant utility automating complex day-to-day scheduling and administrative workflows.",
      "Automated institutional payroll processing and academic performance tracking modules.",
      "Role-based access controls tailored for school administrators, faculty, and staff."
    ],
    results: "Replaced fragmented legacy administrative workflows with a cohesive, scalable cloud platform engineered for modern educational institutions."
  },
  {
    id: "limkokwing-christian-fellowship",
    title: "Limkokwing Christian Fellowship (LCF)",
    description: "The official campus ministry and community outreach web platform for Limkokwing Christian Fellowship, serving 200+ student members with event schedules, live broadcasts, media galleries, spiritual resources, testimonies, and a member portal.",
    tags: [
      "Next.js", "React", "Tailwind CSS", "Community Platform",
      "Member Portal", "Responsive Design", "Vercel",
    ],
    image: "/projects/lcf.png",
    liveUrl: "https://limkokwing-christian-fellowship.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7",
    featured: true,
    problem: "The campus fellowship needed a centralized, welcoming digital home to coordinate weekly gatherings, share sermons and study resources, showcase community stories, and onboard new students.",
    solution: "Designed and deployed an elegant, high-contrast web platform featuring dedicated sections for events, live streams, photo galleries, curated resources, stories, and a student member portal.",
    keyFeatures: [
      "Dedicated Events, Live Stream, Gallery, Resources, and Stories sections for campus-wide engagement.",
      "Student Member Portal and quick onboarding flows ('Join Our Fellowship').",
      "Mobile-first responsive design built for fast access on campus networks.",
      "Clean, editorial typography and dark-theme aesthetic tailored to the fellowship's identity."
    ],
    results: "Strengthened digital outreach and weekly assembly coordination for 200+ fellowship members at Limkokwing University."
  },
  {
    id: "olimod-school-outfitters",
    title: "Olimod School Outfitters",
    description: "An e-commerce and institutional catalog storefront for Sierra Leone's premier school outfitter (Est. 1993), showcasing premium school uniforms, berets, and bespoke prefect badges with product search, curated collections, and direct WhatsApp executive ordering.",
    tags: [
      "Next.js", "React", "Tailwind CSS", "E-Commerce",
      "WhatsApp Orders", "Product Search", "Responsive Design",
    ],
    image: "/projects/olimod.png",
    liveUrl: "https://olimodschooloutfitters.com",
    githubUrl: "https://github.com/brotherJoe-7",
    featured: true,
    problem: "A 30+ year heritage school outfitter in Sierra Leone needed a modern online storefront where parents, students, and school administrators could browse uniform collections, search products, and place bulk or executive orders effortlessly.",
    solution: "Designed and deployed a polished, brand-forward e-commerce web platform featuring instant product search, organized institutional collections, in-store & delivery availability badges, and one-click WhatsApp executive order flows.",
    keyFeatures: [
      "Clean, editorial storefront showcasing uniforms, premium berets, and bespoke prefect badges.",
      "Built-in product search and curated Collections browsing for parents and schools.",
      "Direct WhatsApp Executive Orders integration for rapid institutional and bulk inquiries.",
      "Responsive, mobile-first layout optimized for fast loading across Sierra Leone."
    ],
    results: "Brought a trusted 30+ year Sierra Leonean institution online with a high-trust digital catalog and streamlined customer ordering."
  },
  {
    id: "brojoe-platform",
    title: "BroJoe Platform",
    description: "A personal and operational command center built to help busy professionals and assistants manage expenses, coordinate errands, track transport costs, report to executives, automate calendars, and forecast finances with AI.",
    tags: [
      "React", "Next.js", "Node.js", "Tailwind CSS",
      "AI Financial Forecasting", "Expense Tracking", "Productivity",
    ],
    image: "/projects/brojoe.png",
    liveUrl: "https://brojoe-seven.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7/brojoe",
    featured: true,
    problem: "Executive assistants and independent professionals often juggle scattered receipts, transport logs, errand checklists, and calendar tasks across disconnected apps, making reporting slow and error-prone.",
    solution: "Engineered an all-in-one operational command center inspired by real executive-support workflows, unifying expense and transport tracking, boss-ready reporting, calendar automation, and AI financial forecasting.",
    keyFeatures: [
      "Expense and transport cost tracking with structured reporting for executives and managers.",
      "Errand management and automated calendar scheduling workflows.",
      "AI-powered financial forecasting to project budgets and spending trends.",
      "Clean, modern SaaS dashboard designed for daily operational speed."
    ],
    results: "Turned complex day-to-day operational and executive-support workflows into a streamlined, intelligent web application."
  },
  {
    id: "open-content-sl",
    title: "Open Content SL — Educational Platform",
    description: "An open educational content-sharing platform built for Sierra Leone, enabling students and educators to search, upload, and access verified past papers, study notes, and tutorials by subject and grade level — free, legal, and open.",
    tags: [
      "React", "Next.js", "Node.js", "Tailwind CSS",
      "EdTech", "Search & Discovery", "Resource Sharing",
    ],
    image: "/projects/edu-platform.png",
    liveUrl: "https://educational-content-sharing-platfor.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7/educational-content-sharing-platform",
    featured: true,
    problem: "Students across Sierra Leone frequently face barriers finding reliable, organized past exam papers, lecture notes, and study tutorials tailored to their local curriculum and grade levels.",
    solution: "Built an accessible, open-access educational repository where top educators and students can upload, categorize, and instantly search verified academic materials by subject, grade level, or keyword.",
    keyFeatures: [
      "Fast search and filtering by subject, grade level, and keyword.",
      "Educator upload workflows for sharing verified past papers, notes, and tutorials.",
      "Trending topics and recently uploaded resources discovery feed.",
      "Clean, lightweight, accessible interface optimized for students across Sierra Leone."
    ],
    results: "Created a free, open academic hub democratizing access to high-quality study resources for learners in Sierra Leone."
  },
  {
    id: "leone-ai",
    title: "LeoneAI Trading Assistant",
    description: "A full-stack AI-powered financial trading platform for the Sierra Leone market. Combines a Python AI engine for real-time market signal analysis, a FastAPI REST backend, a React web dashboard with live charts, a Google Gemini AI chatbot, and a React Native mobile app.",
    tags: [
      "Python", "FastAPI", "React", "Google Gemini AI",
      "JavaScript", "Vite", "TailwindCSS",
      "Pandas", "PostgreSQL", "React Native",
    ],
    image: "/projects/leone-ai.png",
    liveUrl: "https://leoneai-trading-assistant.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7",
    featured: true,
    problem: "Traders in Sierra Leone lacked a robust, localized platform that combines real-time financial market signals with accessible, AI-powered analytical tools.",
    solution: "Engineered a comprehensive trading ecosystem utilizing Python for heavy analytical lifting alongside a modern React/Vite dashboard, demystifying complex financial data.",
    keyFeatures: [
      "Real-time Python-driven market signal analysis.",
      "Google Gemini AI automated chatbot for instant trading support.",
      "Cross-platform architecture featuring both Web and React Native applications.",
      "High-throughput PostgreSQL database for dynamic data resolution."
    ],
    results: "Empowered early users with predictive trading intelligence, dramatically reducing the time required for manual chart analysis."
  },
  {
    id: "salone-market",
    title: "Salone Market Hub",
    description: "A multi-vendor e-commerce platform for Sierra Leone with Admin and Seller dashboards, real-time inventory, JWT authentication, WhatsApp order notifications, and an integrated Google Gemini AI chatbot for customer support.",
    tags: [
      "TypeScript", "Next.js", "React", "Node.js",
      "Google Gemini AI", "Express", "PostgreSQL",
      "MongoDB", "JWT", "WhatsApp API",
    ],
    image: "/projects/salone-market.png",
    liveUrl: "https://web-khaki-nu-16.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7",
    featured: true,
    problem: "Local vendors struggled with fragmented sales channels and high barriers to digital entry, making robust e-commerce largely inaccessible within the local ecosystem.",
    solution: "Constructed a centralized, multi-vendor digital hub utilizing Next.js, streamlining inventory management and enabling instant buyer-seller communications.",
    keyFeatures: [
      "Custom Admin and Seller dashboards for granular inventory and user control.",
      "Direct WhatsApp API integration for localized, instant order notifications.",
      "Google Gemini AI deployed as a 24/7 virtual shopping assistant.",
      "Secure JWT authentication protocols protecting vital vendor and buyer data."
    ],
    results: "Provided a unified, highly scalable digital storefront blueprint specifically tailored to empower West African micro-entrepreneurs."
  },
  {
    id: "direct-access-syndicate",
    title: "Direct Access Syndicate",
    description: "A real-time professional services platform connecting IT experts and businesses. Features a Google Gemini AI assistant, live Socket.io chat, automated PDF and receipt generation, QR codes, and Twilio SMS notifications.",
    tags: [
      "JavaScript", "React", "Vite", "Google Gemini AI",
      "TailwindCSS", "Node.js", "Socket.io",
      "Express", "PostgreSQL", "Twilio",
    ],
    image: "/projects/direct-access.png",
    liveUrl: "https://direct-access-syndicate.vercel.app/",
    githubUrl: "https://github.com/brotherJoe-7",
    featured: true,
    problem: "Identifying a gap in the market where existing professional consultation solutions were either too expensive, lacked local context, or failed to provide necessary real-time communications.",
    solution: "Built Direct Access Syndicate from the ground up. Focused heavily on performance, mobile-first accessibility, and seamless real-time integrations to deliver a world-class booking and consultation experience.",
    keyFeatures: [
      "Real-time data synchronization and live messaging utilizing WebSockets (Socket.io).",
      "Automated dynamic PDF and receipt generation featuring embedded QR codes.",
      "Twilio SMS integrations for instant appointment status and alerts.",
      "Custom authentication flow ensuring bank-grade security for professional data."
    ],
    results: "Successfully launched the MVP, achieving significant performance benchmarks with sub-second load times and high interconnectivity for users."
  },
];
