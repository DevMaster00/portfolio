import React, { useEffect, useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Terminal,
  User,
  Sun,
  Moon,
  File,
  GitCommit,
  CircleDot,
} from 'lucide-react';

// ============================================================================
// TODO BEFORE DEPLOYING — personalize these before pushing live:
// 1. EXPERIENCE array below: replace "Tech Corp" / "FinTech Corp" / "Telecom Corp"
//    with your real employer names (or clearly labelled "Confidential — Fintech
//    startup" style if under NDA — never leave generic placeholder text).
// 2. PROJECTS array below: swap the `image` values for real screenshots/GIFs of
//    each app (drop files in public/assets/ and reference them, e.g. "/assets/tasker-1.png").
//    Stock photos of laptops/phones read as unfinished to recruiters.
// 3. Add real, specific metrics anywhere you see [ADD METRIC] in the copy below.
// ============================================================================

const YOUR_NAME = 'Surya';

const NAV_LINKS = [
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'projects', href: '#projects' },
  { label: 'experience', href: '#experience' },
  { label: 'contact', href: '#contact' },
];

const SKILLS: { category: string; dot: string; items: string[] }[] = [
  { category: 'Frontend', dot: 'bg-amber-400', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', dot: 'bg-teal-400', items: ['Node.js', 'Spring Boot', 'Python', 'MongoDB', 'PostgreSQL'] },
  { category: 'Tools & DevOps', dot: 'bg-slate-400', items: ['Git', 'CI/CD', 'Docker', 'Netlify', 'AWS'] }, // TODO: adjust to your real toolset
];

const PROJECTS = [
  {
    id: 1,
    title: 'personal-portfolio.tsx',
    status: 'live',
    description:
      'Personal site built to present my work to recruiters and collaborators. Rebuilt from a template into a fully custom React + Tailwind app with a dark/light theme system.',
    techStack: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=500', // TODO: replace with a real screenshot of this site
    codeLink: 'https://github.com/DevMaster00/portfolio',
    demoLink: 'https://devsurya.netlify.app/',
  },
  {
    id: 2,
    title: 'eco-shoppe.tsx',
    status: 'live',
    description:
      'Full-featured e-commerce site with cart, product search, and order management. Integrated a payment gateway and JWT-based auth, handling [ADD METRIC — e.g. "X concurrent users" or "Y orders processed in testing"].',
    techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'], // TODO: correct to actual stack used
    image: '/assets/ecomm.jpg', // TODO: replace with a real screenshot of the app UI
    codeLink: 'https://github.com/DevMaster00/eco-shoppe', // TODO: point to the actual repo, not your profile
    demoLink: 'https://ecoshoppe.netlify.app/',
  },
  {
    id: 3,
    title: 'tasker.tsx',
    status: 'live',
    description:
      'Task management app with creation, deadlines, priority tags, and progress tracking. Built with authenticated multi-user support, cutting the time to organize a weekly sprint from [ADD METRIC].',
    techStack: ['React', 'Node.js', 'PostgreSQL'], // TODO: correct to actual stack used
    image: '/assets/tech.jpg', // TODO: replace with a real screenshot of the app UI
    codeLink: 'https://github.com/DevMaster00/tasker', // TODO: point to the actual repo, not your profile
    demoLink: 'https://devtasker.netlify.app/',
  },
];

const EXPERIENCE = [
    {
    role: 'Software Engineer & Team Lead',
    company: 'Confidential — Grocery Delivery & E-commerce Startup',
    period: '2024 — Present',
    bullets: [
      'Leading a team of developers to build and maintain scalable e-commerce and delivery applications, ensuring high performance and reliability.',
      'Architecting and implementing new features, optimizing existing code, and ensuring best practices in software development.',
      'Collaborating with cross-functional teams to define project requirements, timelines, and deliverables, driving successful project outcomes.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Confidential - Telecom Corp',
    period: '2022 — 2024',
    bullets: [
      'Developed and maintained full-stack web applications using React, Node.js, and TypeScript, improving user experience and performance.',
      'Implemented RESTful APIs and integrated third-party services, enhancing application functionality and user engagement.',
      'Collaborated with cross-functional teams to deliver high-quality software solutions, meeting project deadlines and requirements.',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Confidential - FinTech Corp',
    period: '2020 — 2022',
    bullets: [
      'Designed and implemented backend services and APIs using Node.js and TypeScript, supporting scalable and secure financial applications.',
      'Optimized database queries and data models, improving application performance and reducing response times.',
      'Worked closely with frontend developers to ensure seamless integration of backend services with user interfaces.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Confidential - Telecom Corp',
    period: '2019 — 2020',
    bullets: [
      'Developed responsive and interactive user interfaces using React and modern JavaScript frameworks, enhancing user experience.',
      'Collaborated with designers and backend developers to implement new features and improve existing functionality.',
      'Participated in code reviews and contributed to the development of coding standards and best practices.',
    ],
  },
];

// Lines rendered inside the hero terminal window, revealed one at a time on mount.
const TERMINAL_LINES: React.ReactNode[] = [
  <>
    <span className="text-slate-400">const</span> surya <span className="text-slate-400">=</span> {'{'}
  </>,
  <>
    &nbsp;&nbsp;role: <span className="text-amber-400">'Full-Stack Developer & Team Lead'</span>,
  </>,
  <>
    &nbsp;&nbsp;stack: [<span className="text-amber-400">'React'</span>, <span className="text-amber-400">'Node.js'</span>, <span className="text-amber-400">'TypeScript'</span>],
  </>,
  <>
    &nbsp;&nbsp;focus: <span className="text-teal-400">'clean code, scalable systems, shipping'</span>,
  </>,
  <>{'};'}</>,
];

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Editor themes read best dark-first
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setVisibleLines(TERMINAL_LINES.length);
      return;
    }
    if (visibleLines >= TERMINAL_LINES.length) return;
    const timer = setTimeout(() => setVisibleLines((v) => v + 1), 320);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark', !isDarkMode);
  };

  return (
    <div className="min-h-screen font-sans bg-[#F6F4EC] text-[#1B1F27] dark:bg-[#11151C] dark:text-[#E7E9EE] transition-colors">
      {/* Editor-tab style nav — keeps Resume/Contact reachable without scrolling */}
      <nav className="sticky top-0 z-40 backdrop-blur bg-[#F6F4EC]/85 dark:bg-[#11151C]/85 border-b border-[#E4E1D6] dark:border-[#232938]">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-1 overflow-x-auto">
            <div className="flex items-center gap-2 pr-4 mr-2 border-r border-[#E4E1D6] dark:border-[#232938] py-3">
              <Terminal size={16} className="text-amber-500 dark:text-amber-400" />
              <span className="font-mono text-sm font-medium">{YOUR_NAME.toLowerCase()}.dev</span>
            </div>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs px-3 py-3 border-b-2 border-transparent hover:border-amber-400 text-[#5B6273] dark:text-[#9AA3B5] hover:text-[#1B1F27] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 pl-2 shrink-0">
            <a
              href="/SS_Resume.pdf"
              download
              className="hidden sm:flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded border border-[#E4E1D6] dark:border-[#232938] hover:border-amber-400 dark:hover:border-amber-400 transition-colors"
            >
              <File size={14} />
              resume
            </a>
            <a
              href="mailto:ayrus9@proton.me"
              className="hidden sm:flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded border border-[#E4E1D6] dark:border-[#232938] hover:border-amber-400 dark:hover:border-amber-400 transition-colors"
            >
              <Mail size={14} />
              contact
            </a>
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="p-2 rounded border border-[#E4E1D6] dark:border-[#232938] hover:border-amber-400 dark:hover:border-amber-400 transition-colors"
            >
              {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero — terminal window is the signature element */}
      <header className="border-b border-[#E4E1D6] dark:border-[#232938]">
        <div className="container mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs px-3 py-1 rounded-full border border-teal-500/40 text-teal-700 dark:text-teal-300 bg-teal-500/10 mb-6">
              <CircleDot size={12} className="fill-teal-500 text-teal-500" />
              open to new opportunities
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold mb-5 tracking-tight">
              Hi, I'm {YOUR_NAME}.
            </h1>
            <p className="text-lg text-[#5B6273] dark:text-[#9AA3B5] mb-8 max-w-lg">
              Full-Stack Developer & Team Leader, passionate about building exceptional web experiences for your business.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/DevMaster00"
                className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded bg-[#1B1F27] text-white dark:bg-amber-400 dark:text-[#11151C] hover:opacity-90 transition-opacity"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/surya9/"
                className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded border border-[#1B1F27] dark:border-[#E7E9EE] hover:border-amber-400 dark:hover:border-amber-400 transition-colors"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                href="/SS_Resume.pdf"
                download
                className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded border border-[#1B1F27] dark:border-[#E7E9EE] hover:border-amber-400 dark:hover:border-amber-400 transition-colors"
              >
                <File size={16} />
                Resume
              </a>
            </div>
          </div>

          {/* Terminal window */}
          <div className="rounded-lg overflow-hidden border border-[#232938] shadow-xl bg-[#0D1016]">
            <div className="flex items-center gap-1.5 px-4 py-3 bg-[#161B25] border-b border-[#232938]">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              <span className="ml-3 font-mono text-xs text-[#6B7280]">about-me.ts</span>
            </div>
            <pre className="font-mono text-sm sm:text-base leading-relaxed p-6 text-[#D7DAE0] min-h-[220px]">
              {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                <div key={i}>{line}</div>
              ))}
              {visibleLines < TERMINAL_LINES.length && <span className="caret text-amber-400" />}
            </pre>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex items-center gap-2 font-mono text-xs text-[#5B6273] dark:text-[#9AA3B5] mb-6">
            <User size={14} />
            <span>// about.tsx</span>
          </div>
          <p className="text-lg leading-relaxed text-[#3A3F4B] dark:text-[#C7CBD4] mb-8">
            With 10+ years of multinational experience in custom web and app development, I specialize in building scalable, high-performance applications using modern technologies. 
            I’m passionate about clean, maintainable code, exceptional user experiences, and solving complex technical challenges.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-sm">
            {[
              ['10+', 'years experience'],
              ['3', 'roles led'],
              ['3', 'full-stack products'],
              ['2', 'primary stacks'],
            ].map(([value, label]) => (
              <div key={label} className="border border-[#E4E1D6] dark:border-[#232938] rounded p-4">
                <div className="text-2xl font-semibold text-amber-500 dark:text-amber-400">{value}</div>
                <div className="text-[#5B6273] dark:text-[#9AA3B5] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white/60 dark:bg-[#161B25]/60 border-y border-[#E4E1D6] dark:border-[#232938]">
        <div className="container mx-auto px-6">
          <div className="font-mono text-xs text-[#5B6273] dark:text-[#9AA3B5] mb-8">
            <span className="text-teal-600 dark:text-teal-400">import</span> {'{ skills }'} <span className="text-teal-600 dark:text-teal-400">from</span> <span className="text-amber-500 dark:text-amber-400">'@{YOUR_NAME.toLowerCase()}/experience'</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SKILLS.map((group) => (
              <div key={group.category} className="bg-white dark:bg-[#11151C] border border-[#E4E1D6] dark:border-[#232938] p-6 rounded-lg">
                <h3 className="flex items-center gap-2 font-mono text-sm font-medium mb-4">
                  <span className={`w-2 h-2 rounded-full ${group.dot}`} />
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-[#F6F4EC] dark:bg-[#1D2330] text-[#3A3F4B] dark:text-[#C7CBD4] border border-[#E4E1D6] dark:border-[#2A3142]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <div className="font-mono text-xs text-[#5B6273] dark:text-[#9AA3B5] mb-8">// projects/</div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="rounded-lg overflow-hidden border border-[#E4E1D6] dark:border-[#232938] bg-white dark:bg-[#161B25] hover:border-amber-400 dark:hover:border-amber-400/60 transition-colors flex flex-col"
              >
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#E4E1D6] dark:border-[#232938] bg-[#FAF9F5] dark:bg-[#11151C]">
                  <CircleDot size={10} className="fill-teal-500 text-teal-500" />
                  <span className="font-mono text-xs text-[#5B6273] dark:text-[#9AA3B5]">{project.title}</span>
                </div>
                <img src={project.image} alt={project.title} className="w-full h-40 object-cover" />
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-sm text-[#3A3F4B] dark:text-[#C7CBD4] mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-auto font-mono text-xs">
                    <a
                      href={project.codeLink}
                      className="flex items-center gap-1 text-[#5B6273] dark:text-[#9AA3B5] hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                      aria-label={`View code for ${project.title}`}
                    >
                      <Github size={13} />
                      code
                    </a>
                    <a
                      href={project.demoLink}
                      className="flex items-center gap-1 text-[#5B6273] dark:text-[#9AA3B5] hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                      aria-label={`View live demo of ${project.title}`}
                    >
                      <ExternalLink size={13} />
                      demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section — git-log inspired timeline */}
      <section id="experience" className="py-20 bg-white/60 dark:bg-[#161B25]/60 border-y border-[#E4E1D6] dark:border-[#232938]">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="font-mono text-xs text-[#5B6273] dark:text-[#9AA3B5] mb-10">$ git log --author={YOUR_NAME.toLowerCase()} --stat</div>
          <div className="space-y-0">
            {EXPERIENCE.map((job, index) => (
              <div key={index} className="relative pl-8 pb-10 last:pb-0 border-l border-[#E4E1D6] dark:border-[#232938] last:border-transparent">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white dark:bg-[#161B25] border-2 border-amber-500 dark:border-amber-400 flex items-center justify-center">
                  <GitCommit size={9} className="text-amber-500 dark:text-amber-400" />
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <span className="font-mono text-xs text-[#5B6273] dark:text-[#9AA3B5]">{job.period}</span>
                </div>
                <p className="font-mono text-sm text-teal-600 dark:text-teal-400 mb-3">{job.company}</p>
                <ul className="space-y-1.5">
                  {job.bullets.map((bullet, i) => (
                    <li key={i} className="text-sm text-[#3A3F4B] dark:text-[#C7CBD4] flex gap-2">
                      <span className="font-mono text-teal-600 dark:text-teal-400 shrink-0">+</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6 text-center max-w-xl">
          <h2 className="text-2xl font-semibold mb-4">Let's build something.</h2>
          <p className="text-[#5B6273] dark:text-[#9AA3B5] mb-8">
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out if you'd like to collaborate.
          </p>
          <div className="flex justify-center gap-3">
            <a
              href="mailto:ayrus9@proton.me"
              className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded bg-[#1B1F27] text-white dark:bg-amber-400 dark:text-[#11151C] hover:opacity-90 transition-opacity"
            >
              <Mail size={16} />
              Connect
            </a>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 font-mono text-sm px-5 py-2.5 rounded border border-[#1B1F27] dark:border-[#E7E9EE] hover:border-amber-400 dark:hover:border-amber-400 transition-colors"
            >
              <File size={16} />
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E4E1D6] dark:border-[#232938] py-8">
        <div className="container mx-auto px-6 text-center font-mono text-xs text-[#5B6273] dark:text-[#9AA3B5]">
          <p>{YOUR_NAME.toLowerCase()}@portfolio:~$ echo "© {new Date().getFullYear()} {YOUR_NAME}. All rights reserved."</p>
        </div>
      </footer>
    </div>
  );
};

export default App;