import { Github, Linkedin, Code2, Mail, Phone, MapPin, Terminal, ChevronDown, Globe, Server, Database, GitBranch, Users, Download, GraduationCap, Wrench, BookOpen } from "lucide-react";
import profileImg from "@/assets/profile.png";
import ThemeToggle from "@/components/ThemeToggle";

const LINKEDIN_URL = "https://www.linkedin.com/in/ankit-tiwari-0099283ba/";
const GITHUB_URL = "https://github.com/Ankit-tiwarii01";
const LEETCODE_URL = "https://leetcode.com/u/ankit_tiwarii01/";
const EMAIL = "ankittiwari100804@gmail.com";
const PHONE = "+91 9625211997";

const Navbar = () => {
  const links = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#stats", label: "Stats" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-heading text-lg text-primary text-glow">
          {"<Ankit />"}
        </a>
        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={18} />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={18} />
          </a>
          <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="text-muted-foreground hover:text-primary transition-colors">
            <Code2 size={18} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

const HeroSection = () => (
  <section className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-16">
    {/* grid background */}
    <div
      className="absolute inset-0 opacity-[0.06] pointer-events-none"
      style={{
        backgroundImage:
          "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage:
          "radial-gradient(ellipse at 30% 40%, black 0%, transparent 70%)",
      }}
    />
    <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-primary/10 blur-[140px] pointer-events-none" />

    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center">
        {/* LEFT */}
        <div>
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-8 font-mono text-xs text-primary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Available for work
          </div>

          <p
            className="animate-fade-in-up font-mono text-sm text-muted-foreground mb-3"
            style={{ animationDelay: "0.1s", opacity: 0 }}
          >
            Hi, I&apos;m
          </p>
          <h1
            className="animate-fade-in-up font-heading font-bold leading-[0.95] tracking-tight mb-6"
            style={{ animationDelay: "0.15s", opacity: 0 }}
          >
            <span className="block text-6xl md:text-7xl lg:text-8xl text-foreground">
              Ankit
            </span>
            <span className="block text-6xl md:text-7xl lg:text-8xl text-foreground">
              Tiwari<span className="text-primary">.</span>
            </span>
          </h1>

          <p
            className="animate-fade-in-up font-mono text-xs md:text-sm text-primary mb-5 tracking-wide"
            style={{ animationDelay: "0.25s", opacity: 0 }}
          >
            {"// Software Engineer · Full Stack Developer (MERN)"}
          </p>

          <p
            className="animate-fade-in-up text-base md:text-lg text-muted-foreground max-w-xl mb-6 font-body leading-relaxed"
            style={{ animationDelay: "0.35s", opacity: 0 }}
          >
            MCA student at C-DAC, GGSIPU. I build scalable MERN apps, design
            clean REST APIs, and sharpen DSA on LeetCode — one commit at a time.
          </p>

          <div
            className="animate-fade-in-up flex flex-wrap items-center gap-x-5 gap-y-2 mb-8 text-xs font-mono text-muted-foreground"
            style={{ animationDelay: "0.45s", opacity: 0 }}
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-primary" /> New Delhi, India
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={14} className="text-primary" /> {PHONE}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={14} className="text-primary" /> {EMAIL}
            </span>
          </div>

          <div
            className="animate-fade-in-up flex flex-wrap gap-3"
            style={{ animationDelay: "0.55s", opacity: 0 }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-primary text-primary-foreground font-heading font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-all"
            >
              View Projects
              <ChevronDown size={16} className="-rotate-90 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-transparent text-foreground font-heading font-semibold px-6 py-3 rounded-full border border-border hover:border-primary/60 hover:text-primary transition-colors"
            >
              Let&apos;s Talk
            </a>
            <a
              href="/Ankit_Tiwari_Resume.pdf"
              download
              className="inline-flex items-center gap-2 bg-transparent text-foreground font-heading font-semibold px-6 py-3 rounded-full border border-border hover:border-primary/60 hover:text-primary transition-colors"
            >
              <Download size={16} /> Resume
            </a>
          </div>
        </div>

        {/* RIGHT — code card */}
        <div
          className="animate-fade-in-up relative"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 blur-2xl rounded-3xl" />
          <div className="relative bg-[#0d1117]/95 backdrop-blur border border-border rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-secondary/40">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                ankit.js
              </span>
              <img
                src={profileImg}
                alt="Ankit Tiwari"
                className="w-7 h-7 rounded-full object-cover border border-primary/40"
              />
            </div>
            <pre className="px-5 py-5 font-mono text-[13px] md:text-sm leading-relaxed text-secondary-foreground overflow-x-auto">
{`const `}<span className="text-primary">developer</span>{` = {
  `}<span className="text-yellow-400">name</span>{`: `}<span className="text-green-400">"Ankit Tiwari"</span>{`,
  `}<span className="text-yellow-400">role</span>{`: `}<span className="text-green-400">"Full Stack Developer"</span>{`,
  `}<span className="text-yellow-400">stack</span>{`: [
    `}<span className="text-green-400">"React"</span>{`, `}<span className="text-green-400">"Node.js"</span>{`,
    `}<span className="text-green-400">"Express"</span>{`, `}<span className="text-green-400">"MongoDB"</span>{`
  ],
  `}<span className="text-yellow-400">education</span>{`: `}<span className="text-green-400">"MCA @ C-DAC"</span>{`,
  `}<span className="text-yellow-400">solved</span>{`: `}<span className="text-orange-400">205</span>{`,
  `}<span className="text-yellow-400">coffee</span>{`: `}<span className="text-orange-400">Infinity</span>{`,
};`}
            </pre>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="hidden md:flex items-center gap-2 mt-16 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
      >
        <span className="w-10 h-px bg-border" /> Scroll
      </a>
    </div>
  </section>
);

const SectionHeading = ({ title, prefix }: { title: string; prefix: string }) => (
  <div className="flex items-center gap-4 mb-12">
    <span className="text-primary font-mono text-sm">{prefix}.</span>
    <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{title}</h2>
    <div className="flex-1 h-px bg-border" />
  </div>
);

const AboutSection = () => (
  <section id="about" className="py-24 relative">
    <div className="container mx-auto px-6">
      <SectionHeading title="About Me" prefix="01" />
      <div className="max-w-3xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-6 md:p-8 font-mono text-sm">
          <div className="flex items-center gap-2 mb-4 text-muted-foreground">
            <Terminal size={14} className="text-primary" />
            <span>~/about</span>
          </div>
          <div className="space-y-3 text-secondary-foreground leading-relaxed">
            <p>
              <span className="text-primary">{">"}</span> I&apos;m <span className="text-primary">Ankit Tiwari</span>, a Software Engineer and aspiring Full Stack Developer based in <span className="text-primary">New Delhi, India</span>.
            </p>
            <p>
              <span className="text-primary">{">"}</span> Currently pursuing <span className="text-primary">MCA at C-DAC, GGSIPU</span> with a CGPA of <span className="text-primary">8.63</span>, building strong fundamentals in CS and systems design.
            </p>
            <p>
              <span className="text-primary">{">"}</span> I work primarily with the <span className="text-primary">MERN Stack</span> — MongoDB, Express.js, React.js, Node.js — designing RESTful APIs and shipping responsive web apps.
            </p>
            <p>
              <span className="text-primary">{">"}</span> Outside of projects, I sharpen problem-solving on <span className="text-primary">LeetCode</span> (205+ problems solved across Easy, Medium &amp; Hard).
            </p>
            <p>
              <span className="text-primary">{">"}</span> Passionate about <span className="text-primary">clean, maintainable code</span>, scalable architecture, and delivering high-quality software.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 size={16} className="text-primary" />,
      skills: ["JavaScript", "C", "C++", "SQL", "HTML5", "CSS3"],
    },
    {
      title: "Frontend",
      icon: <Globe size={16} className="text-primary" />,
      skills: ["React.js", "Tailwind CSS", "Bootstrap", "Responsive Design"],
    },
    {
      title: "Backend",
      icon: <Server size={16} className="text-primary" />,
      skills: ["Node.js", "Express.js", "REST APIs", "Mongoose"],
    },
    {
      title: "Databases",
      icon: <Database size={16} className="text-primary" />,
      skills: ["MongoDB", "MySQL", "SQL Server"],
    },
    {
      title: "Tools & Platforms",
      icon: <Wrench size={16} className="text-primary" />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Netlify"],
    },
    {
      title: "CS Fundamentals",
      icon: <BookOpen size={16} className="text-primary" />,
      skills: ["DSA", "OOP", "DBMS", "Operating Systems"],
    },
    {
      title: "Version Control",
      icon: <GitBranch size={16} className="text-primary" />,
      skills: ["Git", "GitHub", "Branching", "Pull Requests"],
    },
    {
      title: "Soft Skills",
      icon: <Users size={16} className="text-primary" />,
      skills: ["Communication", "Teamwork", "Adaptability", "Problem Solving"],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <SectionHeading title="Skills" prefix="02" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-2 mb-4">
                {cat.icon}
                <h3 className="font-heading text-sm text-primary">{`// ${cat.title}`}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-secondary text-secondary-foreground font-mono text-xs px-3 py-1.5 rounded-md border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "College Community Hub",
      period: "Sep 2025 – Jun 2026",
      description: "Full-stack platform for student mentorship, announcements, job sharing and secure communication, with role-based access control and admin verification.",
      tech: ["React.js", "Tailwind CSS", "Python", "MySQL"],
      highlights: ["Role-Based Access Control", "Admin Verification", "Responsive UI", "Secure Communication"],
    },
    {
      title: "Real-Time Chat Application",
      period: "MERN Stack",
      description: "Real-time one-to-one messaging app with REST APIs built on Express.js and Node.js, MongoDB-backed message storage, and a responsive React SPA.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
      highlights: ["Instant Messaging", "REST APIs", "MongoDB Storage", "Responsive SPA"],
    },
    {
      title: "GenUI – AI Code Generation Platform",
      period: "AI Web Platform",
      description: "AI-powered platform that turns natural-language prompts into production-ready code, with framework selection and a live preview to accelerate developer workflows.",
      tech: ["React.js", "AI APIs", "JavaScript"],
      highlights: ["Prompt → Code", "Framework Selection", "Live Preview", "Modern UI"],
    },
  ];

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeading title="Projects" prefix="03" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project) => (
            <div key={project.title} className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors group">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-heading text-lg text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
              </div>
              <p className="font-mono text-xs text-primary/80 mb-3">{project.period}</p>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="bg-primary/10 text-primary font-mono text-xs px-2 py-1 rounded">{t}</span>
                ))}
              </div>
              <div className="space-y-1">
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                    <span className="text-primary">▹</span> {h}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
          >
            <Github size={16} /> See more on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

const EducationSection = () => {
  const items = [
    {
      degree: "Master of Computer Applications (MCA)",
      org: "C-DAC, GGSIPU, Noida",
      period: "2025 – 2027",
      score: "CGPA: 8.63",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      org: "J.B Knowledge Institute of Tech. Management, MDU, Faridabad",
      period: "2022 – 2025",
      score: "",
    },
    {
      degree: "Senior Secondary (Class XII), CBSE",
      org: "Govt. Boys Sr. Sec. School, Pushp Vihar, New Delhi",
      period: "2020 – 2022",
      score: "",
    },
  ];

  return (
    <section id="education" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <SectionHeading title="Education" prefix="04" />
        <div className="max-w-3xl mx-auto space-y-4">
          {items.map((e) => (
            <div key={e.degree} className="bg-card border border-border rounded-xl p-6 flex items-start gap-4 hover:border-primary/30 transition-colors">
              <div className="w-10 h-10 shrink-0 bg-primary/10 rounded-lg flex items-center justify-center">
                <GraduationCap size={18} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-base text-foreground">{e.degree}</h3>
                <p className="text-sm text-muted-foreground">{e.org}</p>
                <div className="flex flex-wrap gap-x-4 mt-2 font-mono text-xs">
                  <span className="text-primary">{e.period}</span>
                  <span className="text-muted-foreground">{e.score}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  const stats = [
    { label: "Problems Solved", value: "205" },
    { label: "Easy Solved", value: "79" },
    { label: "Medium Solved", value: "112" },
    { label: "Hard Solved", value: "14" },
  ];

  const breakdown = [
    { label: "Easy", solved: 79, total: 935, color: "text-green-600" },
    { label: "Medium", solved: 112, total: 2033, color: "text-yellow-600" },
    { label: "Hard", solved: 14, total: 920, color: "text-red-600" },
  ];

  return (
    <section id="stats" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeading title="LeetCode Stats" prefix="05" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card border border-border rounded-xl p-5 text-center hover:border-primary/30 transition-colors">
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary text-glow mb-1">{stat.value}</div>
              <div className="font-mono text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="max-w-md mx-auto bg-card border border-border rounded-xl p-6">
          <h3 className="font-heading text-sm text-muted-foreground mb-4">Difficulty Breakdown</h3>
          <div className="space-y-3">
            {breakdown.map((item) => (
              <div key={item.label} className="flex items-center justify-between font-mono text-sm">
                <span className={item.color}>{item.label}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${(item.solved / item.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-muted-foreground text-xs">{item.solved}/{item.total}</span>
                </div>
              </div>
            ))}
          </div>
          <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" className="block text-center mt-5 font-mono text-xs text-primary hover:underline">
            View full profile on LeetCode →
          </a>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section id="contact" className="py-24 bg-card/30">
    <div className="container mx-auto px-6">
      <SectionHeading title="Get in Touch" prefix="06" />
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-muted-foreground mb-10 text-lg">
          I&apos;m open to internships, full-time roles, and collaboration on interesting MERN / full-stack projects. Let&apos;s talk.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors group">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Mail size={18} className="text-primary" />
            </div>
            <div className="text-left overflow-hidden">
              <div className="font-mono text-xs text-muted-foreground">Email</div>
              <div className="text-sm text-foreground truncate">{EMAIL}</div>
            </div>
          </a>
          <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3 bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors group">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Phone size={18} className="text-primary" />
            </div>
            <div className="text-left">
              <div className="font-mono text-xs text-muted-foreground">Phone</div>
              <div className="text-sm text-foreground">{PHONE}</div>
            </div>
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors group">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Github size={18} className="text-primary" />
            </div>
            <div className="text-left">
              <div className="font-mono text-xs text-muted-foreground">GitHub</div>
              <div className="text-sm text-foreground">Ankit-tiwarii01</div>
            </div>
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-colors group">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Linkedin size={18} className="text-primary" />
            </div>
            <div className="text-left">
              <div className="font-mono text-xs text-muted-foreground">LinkedIn</div>
              <div className="text-sm text-foreground">ankit-tiwari-0099283ba</div>
            </div>
          </a>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-heading font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity animate-pulse-glow"
          >
            <Mail size={18} /> Say Hello
          </a>
          <a
            href="/Ankit_Tiwari_Resume.pdf"
            download
            className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground font-heading font-semibold px-8 py-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
          >
            <Download size={18} /> Download Resume
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <span className="font-mono text-sm text-muted-foreground">
        © {new Date().getFullYear()} Ankit Tiwari. Built with React + Vite.
      </span>
      <div className="flex items-center gap-4">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
          <Github size={16} />
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
          <Linkedin size={16} />
        </a>
        <a href={LEETCODE_URL} target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="text-muted-foreground hover:text-primary transition-colors">
          <Code2 size={16} />
        </a>
      </div>
    </div>
  </footer>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <StatsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
