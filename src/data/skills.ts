export interface Skill {
  category: string;
  items: string[];
}

export const skills: Skill[] = [
  {
    category: "Software Development",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "FastAPI", "Python", "TypeScript", "JavaScript", "RESTful APIs", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    category: "Cybersecurity & Infrastructure",
    items: ["Vulnerability Assessment", "Sandboxed Environment Testing", "JWT Authentication", "Secure Network Protocols", "Kali Linux (VirtualBox Lab)", "Automated Code Auditing"],
  },
  {
    category: "Databases & Tools",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Git & GitHub", "Docker Containerization", "Vercel Deployment", "Microsoft Excel"],
  },
  {
    category: "AI & Intelligent Systems",
    items: ["Google Gemini AI", "AI Product Discovery", "Automated Workflow Assistants", "AI Layout Generation", "Data Analysis (Pandas)"],
  },
  {
    category: "Core CS & Engineering",
    items: ["Data Structures & Algorithms", "Database Management Systems", "Object-Oriented Programming", "Data Communications & Networking", "Multi-Tenant SaaS Architecture"],
  },
];
