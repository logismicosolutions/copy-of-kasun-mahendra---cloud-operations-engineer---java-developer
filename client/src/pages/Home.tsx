/**
 * Design reminder — Mission-Control Editorial:
 * Use measured asymmetry, telemetry rails, crisp Signal Azure actions, sparse
 * Java Ember status details, and verified CV content only.
 */
import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Check,
  Cloud,
  Database,
  Download,
  ExternalLink,
  Gauge,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

const ASSETS = {
  hero: "/manus-storage/kasun-hero-cloud-command_3c564131.png",
  about: "/manus-storage/kasun-about-systems-avatar_c9e9b52c.png",
  contact: "/manus-storage/kasun-contact-network-horizon_e1ffe108.png",
  logo: "/manus-storage/kasun-km-circuit-mark_cfb380b4.png",
  resume: "/manus-storage/Kasun_Mahendra_Resume_632021ae.pdf",
};

const ROLE = "Cloud Operations Engineer & Java Developer";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

type Accent = "azure" | "ember" | "mist";

const experience: Array<{
  code: string;
  role: string;
  company: string;
  period: string;
  location: string;
  accent: Accent;
  summary: string;
  highlights: string[];
  stack: string[];
}> = [
  {
    code: "OPS-03",
    role: "Cloud Operations Engineer",
    company: "Sitecore",
    period: "Feb 2025 — Present",
    location: "Remote / Hybrid",
    accent: "azure",
    summary:
      "Operating cloud-hosted environments for global clients with a focus on reliable delivery, automation, and production response.",
    highlights: [
      "Spearheaded the migration of Solr search services from third-party vendors to Sitecore-hosted Azure environments.",
      "Orchestrated Azure infrastructure and Azure DevOps pipelines to automate deployments and improve operational efficiency.",
      "Resolved complex production and non-production incidents through ServiceNow while maintaining high availability.",
      "Provided L2 support under strict SLA commitments, ensuring 99.9% service reliability for global clients.",
      "Collaborated with cross-functional global teams to improve cloud scalability and performance.",
    ],
    stack: ["Azure", "Azure DevOps", "Apache Solr", "ServiceNow", "L2 Support"],
  },
  {
    code: "ENG-02",
    role: "Java Engineer",
    company: "CBC Tech Solutions",
    period: "Jul 2023 — Feb 2025",
    location: "Colombo, Sri Lanka",
    accent: "ember",
    summary:
      "Engineered and supported mission-critical banking software within a demanding production environment.",
    highlights: [
      "Developed and maintained Commercial Bank of Ceylon’s mission-critical E-wallet platform using Java, Spring, and Oracle WebLogic.",
      "Designed robust SOAP and RESTful API services for reliable financial transactions.",
      "Served on the Production Response Team, rapidly resolving software-related production issues.",
      "Used Docker and Kubernetes for containerized application management and deployment.",
      "Partnered with the R&D team to troubleshoot and strengthen core banking functionality.",
    ],
    stack: ["Java", "Spring", "WebLogic", "Docker", "Kubernetes"],
  },
  {
    code: "DEV-01",
    role: "Fullstack Developer",
    company: "Mac Solutions",
    period: "Sep 2020 — Jul 2023",
    location: "Kandy, Sri Lanka",
    accent: "mist",
    summary:
      "Built scalable web experiences across React frontends and Spring Boot services, with measurable product and reliability gains.",
    highlights: [
      "Engineered a React web application that increased user engagement by 50% within its first month.",
      "Applied Agile methods that reduced product development time by 30% and improved team velocity.",
      "Improved system reliability by 25% through scalable REST APIs and third-party integrations.",
      "Reduced production bugs by 25% through rigorous code reviews and engineering best practices.",
      "Developed scalable Spring Boot services for high-traffic web applications.",
    ],
    stack: ["React", "Spring Boot", "REST APIs", "Agile", "Code Review"],
  },
];

const skillGroups: Array<{
  label: string;
  code: string;
  description: string;
  icon: LucideIcon;
  accent: Accent;
  layout: string;
  skills: string[];
}> = [
  {
    label: "Cloud & DevOps",
    code: "CLOUD-01",
    description: "Infrastructure, orchestration, delivery, and operational tooling.",
    icon: Cloud,
    accent: "azure",
    layout: "lg:col-span-7",
    skills: ["Azure", "Azure DevOps", "Docker", "Kubernetes", "CI/CD", "Linux"],
  },
  {
    label: "Backend & Middleware",
    code: "CORE-02",
    description: "Production-grade services, messaging, search, and application platforms.",
    icon: Server,
    accent: "ember",
    layout: "lg:col-span-5",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Hibernate",
      "Oracle WebLogic",
      "Apache Solr",
      "RabbitMQ",
      "Apache Kafka",
    ],
  },
  {
    label: "Frontend & Data",
    code: "DATA-03",
    description: "Interfaces, relational data, and web application foundations.",
    icon: Database,
    accent: "mist",
    layout: "lg:col-span-5",
    skills: ["React", "JSP", "Servlet", "SQL", "Oracle", "MySQL"],
  },
  {
    label: "Engineering Foundations",
    code: "TOOLS-04",
    description: "Languages, APIs, source control, and production-facing practices.",
    icon: Terminal,
    accent: "azure",
    layout: "lg:col-span-7",
    skills: ["REST", "SOAP", "COBOL", "Bash", "Git", "Production Support", "ServiceNow"],
  },
];

const impactMetrics = [
  { value: "50%", label: "user engagement increase", note: "React application" },
  { value: "30%", label: "shorter development time", note: "Agile delivery" },
  { value: "25%", label: "system reliability gain", note: "scalable APIs" },
  { value: "25%", label: "fewer production bugs", note: "review discipline" },
];

const operatingPrinciples: Array<{
  icon: LucideIcon;
  title: string;
  text: string;
  code: string;
}> = [
  {
    icon: ShieldCheck,
    title: "Reliability first",
    text: "SLA-aware operations, thoughtful incident response, and dependable production support.",
    code: "99.9",
  },
  {
    icon: Workflow,
    title: "Automate the repeatable",
    text: "Azure DevOps pipelines and orchestration that reduce friction across delivery workflows.",
    code: "CI/CD",
  },
  {
    icon: Braces,
    title: "Build across layers",
    text: "Experience spanning React interfaces, Java services, middleware, data, and cloud environments.",
    code: "FULL",
  },
];

const accentClasses: Record<Accent, { text: string; border: string; dot: string; wash: string }> = {
  azure: {
    text: "text-[#54b7ff]",
    border: "border-[#37a9ff]/45",
    dot: "bg-[#37a9ff] shadow-[0_0_18px_rgba(55,169,255,.75)]",
    wash: "from-[#37a9ff]/12",
  },
  ember: {
    text: "text-[#ff9a59]",
    border: "border-[#ff8a3d]/45",
    dot: "bg-[#ff8a3d] shadow-[0_0_18px_rgba(255,138,61,.65)]",
    wash: "from-[#ff8a3d]/10",
  },
  mist: {
    text: "text-[#d7e4f2]",
    border: "border-[#91a8c2]/35",
    dot: "bg-[#b7c8d9] shadow-[0_0_15px_rgba(183,200,217,.45)]",
    wash: "from-[#91a8c2]/10",
  },
};

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="mb-8 flex items-center gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#91a8c2]">
      <span className="text-[#37a9ff]">{index}</span>
      <span className="h-px w-10 bg-[#37a9ff]/55" />
      <span>{label}</span>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="Kasun Mahendra — Home">
      <span className="relative grid size-10 shrink-0 place-items-center border border-[#37a9ff]/30 bg-[#0c192b]/85 signal-brackets">
        <img
          src={ASSETS.logo}
          alt=""
          className="size-8 object-contain transition-transform duration-200 group-hover:scale-105"
        />
      </span>
      {!compact && (
        <span className="hidden leading-none sm:block">
          <span className="block font-display text-[13px] font-semibold tracking-[0.16em] text-[#f2f7fc]">
            KASUN / MAHENDRA
          </span>
          <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.22em] text-[#6f88a4]">
            Cloud + Software
          </span>
        </span>
      )}
    </a>
  );
}

function Navigation({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled ? "nav-surface py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between gap-5">
        <Brand />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={activeSection === item.id ? "page" : undefined}
              className={`relative px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-150 after:absolute after:inset-x-3.5 after:bottom-0 after:h-px after:origin-left after:bg-[#37a9ff] after:transition-transform after:duration-200 ${
                activeSection === item.id
                  ? "text-[#f2f7fc] after:scale-x-100"
                  : "text-[#91a8c2] after:scale-x-0 hover:text-[#f2f7fc] hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={ASSETS.resume}
            download="Kasun_Mahendra_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 border border-[#37a9ff]/45 bg-[#37a9ff] px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.13em] text-[#07111f] shadow-[0_0_24px_rgba(55,169,255,.16)] transition duration-150 hover:-translate-y-0.5 hover:bg-[#6bc1ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37a9ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07111f] active:scale-[.97] sm:flex"
          >
            <Download className="size-3.5" />
            Resume
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center border border-white/10 bg-[#0c192b]/85 text-[#f2f7fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37a9ff] lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="container mt-3 lg:hidden"
        >
          <nav className="border border-white/10 bg-[#081421]/95 p-3 shadow-2xl backdrop-blur-xl" aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-white/7 px-3 py-4 font-mono text-xs uppercase tracking-[0.16em] text-[#d7e4f2] last:border-b-0"
              >
                <span>
                  <span className="mr-3 text-[#37a9ff]">0{index}</span>
                  {item.label}
                </span>
                <ArrowDownRight className="size-4 text-[#6f88a4]" />
              </a>
            ))}
            <a
              href={ASSETS.resume}
              download="Kasun_Mahendra_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 bg-[#37a9ff] px-4 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#07111f] sm:hidden"
            >
              <Download className="size-4" /> Download resume
            </a>
          </nav>
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [typedRole, setTypedRole] = useState("");

  useEffect(() => {
    if (reduceMotion) {
      setTypedRole(ROLE);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedRole(ROLE.slice(0, index));
      if (index >= ROLE.length) window.clearInterval(timer);
    }, 42);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section id="home" className="relative min-h-[860px] overflow-hidden border-b border-white/7 pt-28 lg:min-h-screen lg:pt-32">
      <div className="absolute inset-0">
        <img src={ASSETS.hero} alt="" className="hero-art h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#07111f_0%,rgba(7,17,31,.95)_36%,rgba(7,17,31,.58)_65%,rgba(7,17,31,.34)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#07111f_0%,transparent_35%,rgba(7,17,31,.25)_100%)]" />
        <div className="tech-grid absolute inset-0 opacity-35" />
      </div>

      <div className="orbit orbit-one" aria-hidden="true">
        <span className="orbit-node" />
      </div>
      <div className="orbit orbit-two" aria-hidden="true">
        <span className="orbit-node orbit-node-ember" />
      </div>

      <div className="container relative z-10 grid min-h-[720px] items-center gap-12 pb-24 pt-12 lg:grid-cols-[1.18fr_.82fr] lg:pb-20 lg:pt-6">
        <div className="max-w-4xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9db1c7]"
          >
            <span className="status-dot" />
            <span>Cloud systems, kept dependable.</span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="hero-name max-w-[12ch] font-display text-[clamp(4.25rem,10vw,8.6rem)] font-semibold leading-[0.82] tracking-[-0.075em]"
          >
            Kasun
            <br />
            Mahendra
          </motion.h1>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mt-9 min-h-8 font-mono text-[13px] font-medium tracking-[0.04em] text-[#54b7ff] sm:text-base"
            aria-label={ROLE}
          >
            <span aria-hidden="true">&gt; {typedRole}</span>
            <span className="type-caret ml-1" aria-hidden="true" />
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="mt-5 max-w-2xl text-base leading-8 text-[#a7bad0] sm:text-lg"
          >
            Building scalable cloud infrastructures and high-performance full-stack applications with 5+ years of operational excellence.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.36, ease: [0.23, 1, 0.32, 1] }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#experience" className="primary-cta group">
              View my work
              <ArrowDownRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="secondary-cta group">
              Contact me
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.46, ease: [0.23, 1, 0.32, 1] }}
            className="mt-14 grid max-w-2xl grid-cols-3 border-y border-white/9"
          >
            {[
              ["5+", "Years engineering"],
              ["99.9%", "Service reliability"],
              ["3", "Production roles"],
            ].map(([value, label], index) => (
              <div key={label} className={`py-5 ${index > 0 ? "border-l border-white/9 pl-5 sm:pl-7" : "pr-4"}`}>
                <div className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#f2f7fc] sm:text-3xl">{value}</div>
                <div className="mt-1.5 font-mono text-[8px] uppercase leading-4 tracking-[0.14em] text-[#7189a3] sm:text-[9px]">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.72, delay: 0.32, ease: [0.23, 1, 0.32, 1] }}
          className="relative hidden min-h-[560px] items-end justify-end lg:flex"
          aria-hidden="true"
        >
          <div className="absolute right-[9%] top-[14%] w-56 border border-[#37a9ff]/25 bg-[#091729]/72 p-4 shadow-[0_24px_80px_rgba(0,0,0,.28)] backdrop-blur-md signal-brackets">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#7e97b1]">
              <span>Current post</span>
              <Activity className="size-3.5 text-[#37a9ff]" />
            </div>
            <div className="mt-6 font-display text-xl font-semibold text-[#f2f7fc]">Sitecore</div>
            <div className="mt-2 text-xs leading-5 text-[#9fb3c9]">Cloud Operations Engineer</div>
            <div className="mt-5 flex items-center gap-2 border-t border-white/8 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#54b7ff]">
              <span className="size-1.5 bg-[#37a9ff] shadow-[0_0_10px_#37a9ff]" />
              Azure / Solr / DevOps
            </div>
          </div>

          <div className="mb-16 mr-2 w-64 border border-white/10 bg-[#091421]/78 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7e97b1]">Reliability profile</span>
              <Gauge className="size-4 text-[#ff8a3d]" />
            </div>
            <div className="mt-5 flex items-end justify-between gap-5">
              <div>
                <div className="font-display text-4xl font-semibold tracking-[-0.06em] text-[#f2f7fc]">99.9%</div>
                <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-[#7189a3]">SLA commitment</div>
              </div>
              <div className="flex h-12 items-end gap-1">
                {[24, 30, 22, 38, 31, 44, 40].map((height, index) => (
                  <span
                    key={index}
                    className={index === 6 ? "w-1.5 bg-[#ff8a3d]" : "w-1.5 bg-[#37a9ff]/55"}
                    style={{ height }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7189a3] transition-colors hover:text-[#f2f7fc] lg:flex"
      >
        Scroll to inspect
        <span className="grid size-7 place-items-center border border-white/10">
          <ArrowDownRight className="size-3.5" />
        </span>
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#081421] py-24 sm:py-32 lg:py-40">
      <div className="tech-grid absolute inset-0 opacity-15" />
      <div className="container relative z-10">
        <div className="grid gap-14 lg:grid-cols-[.84fr_1.16fr] lg:gap-20">
          <Reveal>
            <SectionLabel index="01" label="About / Operating model" />
            <div className="image-frame relative mx-auto max-w-[520px] lg:mx-0">
              <div
                className="systems-visual aspect-[4/5] w-full"
                role="img"
                aria-label="Abstract cloud topology showing connected infrastructure, delivery, services, and data"
              >
                <div className="system-orbit system-orbit-outer" />
                <div className="system-orbit system-orbit-inner" />
                <div className="system-route system-route-a" />
                <div className="system-route system-route-b" />
                <div className="system-route system-route-c" />

                <div className="system-core">
                  <span className="system-core-ring" />
                  <Cloud className="relative z-10 size-12 text-[#c9e8ff]" strokeWidth={1.25} />
                  <span className="absolute -bottom-7 font-mono text-[8px] uppercase tracking-[0.18em] text-[#54b7ff]">Core / available</span>
                </div>

                <div className="system-node system-node-a">
                  <Server className="size-4" />
                  <span>Infra</span>
                </div>
                <div className="system-node system-node-b">
                  <Workflow className="size-4" />
                  <span>Delivery</span>
                </div>
                <div className="system-node system-node-c">
                  <Braces className="size-4" />
                  <span>Services</span>
                </div>
                <div className="system-node system-node-d">
                  <Database className="size-4" />
                  <span>Data</span>
                </div>

                <div className="system-telemetry left-5 top-5">
                  <span>Topology / KM-01</span>
                  <span className="text-[#37a9ff]">Azure + Java</span>
                </div>
                <div className="system-telemetry bottom-5 right-5 text-right">
                  <span>Route health</span>
                  <span className="text-[#ff9a59]">Nominal</span>
                </div>
              </div>
              <div className="scanline" aria-hidden="true" />
              <div className="absolute -bottom-5 -right-3 border border-[#37a9ff]/30 bg-[#07111f]/94 p-4 shadow-xl backdrop-blur-md sm:right-5">
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7189a3]">Base node</div>
                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#f2f7fc]">
                  <MapPin className="size-4 text-[#ff8a3d]" />
                  Bibile, Sri Lanka
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:pt-14">
            <Reveal>
              <p className="max-w-xl font-mono text-[10px] uppercase tracking-[0.2em] text-[#54b7ff]">Reliability is the product.</p>
              <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#f2f7fc] sm:text-5xl lg:text-6xl">
                Engineering calm into complex systems.
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-8 text-[#a7bad0] sm:text-lg">
                I’m a Cloud Operations Engineer and Java Developer with 5+ years of experience building and managing scalable cloud infrastructure and full-stack applications. My work spans Azure environments, Azure DevOps automation, Java and Spring Boot ecosystems, complex Solr migrations, and production support under strict SLA commitments.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#829ab4]">
                I work comfortably across operational and development boundaries—diagnosing production issues, strengthening delivery pipelines, and collaborating with global teams to improve performance, scalability, and availability.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-px border border-white/9 bg-white/9 sm:grid-cols-3">
              {operatingPrinciples.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <Reveal key={principle.title} delay={index * 0.07} className="bg-[#0b1829] p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid size-10 place-items-center border border-[#37a9ff]/25 bg-[#37a9ff]/6 text-[#54b7ff]">
                        <Icon className="size-4.5" />
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#ff9a59]">{principle.code}</span>
                    </div>
                    <h3 className="mt-7 font-display text-lg font-semibold text-[#f2f7fc]">{principle.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#829ab4]">{principle.text}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-[#07111f] py-24 sm:py-32 lg:py-40">
      <div className="absolute left-[7%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#37a9ff]/13 to-transparent" />
      <div className="container relative z-10">
        <div className="grid gap-16 lg:grid-cols-[.62fr_1.38fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <SectionLabel index="02" label="Experience / Career route" />
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#f2f7fc] sm:text-5xl lg:text-6xl">
              Built for production.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-[#829ab4]">
              A career path from full-stack product engineering to mission-critical banking systems and cloud operations.
            </p>
            <div className="mt-10 hidden max-w-xs border-l border-[#37a9ff]/35 pl-5 font-mono text-[10px] uppercase leading-6 tracking-[0.15em] text-[#6f88a4] lg:block">
              <span className="block text-[#54b7ff]">2020 → Present</span>
              Three roles. One reliability mindset.
            </div>
          </Reveal>

          <div className="relative pl-5 sm:pl-10">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-[#37a9ff]/65 via-[#ff8a3d]/40 to-white/10" />
            <div className="space-y-6 sm:space-y-8">
              {experience.map((item, index) => {
                const colors = accentClasses[item.accent];
                return (
                  <Reveal key={item.company} delay={index * 0.06}>
                    <article className={`experience-card group relative border ${colors.border} bg-gradient-to-br ${colors.wash} to-transparent p-6 sm:p-8`}>
                      <span className={`absolute -left-[25px] top-9 size-2.5 ${colors.dot} sm:-left-[45px]`} aria-hidden="true" />
                      <div className="flex flex-col gap-5 border-b border-white/8 pb-6 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className={`font-mono text-[9px] uppercase tracking-[0.18em] ${colors.text}`}>{item.code}</div>
                          <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#f2f7fc] sm:text-3xl">{item.role}</h3>
                          <div className="mt-2 text-base font-medium text-[#c7d6e5]">{item.company}</div>
                        </div>
                        <div className="shrink-0 text-left sm:text-right">
                          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d7e4f2]">{item.period}</div>
                          <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#7189a3]">{item.location}</div>
                        </div>
                      </div>

                      <p className="mt-6 max-w-3xl text-sm leading-7 text-[#93a9c0] sm:text-[15px]">{item.summary}</p>

                      <ul className="mt-6 space-y-3.5">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3 text-sm leading-6 text-[#aebfd1]">
                            <Check className={`mt-1 size-3.5 shrink-0 ${colors.text}`} strokeWidth={2} />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-2 border-t border-white/8 pt-5">
                        {item.stack.map((skill) => (
                          <span key={skill} className="border border-white/10 bg-[#07111f]/55 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#8fa6bf]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <Reveal className="mt-20 border-y border-white/9 bg-[#0a1727]/60" delay={0.08}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {impactMetrics.map((metric, index) => (
              <div key={metric.label} className={`p-6 sm:p-7 ${index > 0 ? "border-t border-white/9 sm:border-l sm:border-t-0" : ""} ${index === 2 ? "sm:border-l-0 lg:border-l" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-4xl font-semibold tracking-[-0.055em] text-[#f2f7fc]">{metric.value}</span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#ff9a59]">Impact</span>
                </div>
                <div className="mt-4 text-sm font-medium text-[#c6d4e2]">{metric.label}</div>
                <div className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#637d98]">{metric.note}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[#091625] py-24 sm:py-32 lg:py-40">
      <div className="tech-grid absolute inset-0 opacity-20" />
      <div className="container relative z-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_.72fr]">
          <Reveal>
            <SectionLabel index="03" label="Skills / Technical matrix" />
            <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#f2f7fc] sm:text-5xl lg:text-6xl">
              One stack. Many layers.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-base leading-8 text-[#8da4bc] lg:ml-auto">
              Cloud infrastructure, production middleware, service development, front-end delivery, and relational data—connected by a practical operations mindset.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            const colors = accentClasses[group.accent];
            return (
              <Reveal key={group.label} delay={index * 0.06} className={group.layout}>
                <article className={`skill-card h-full border ${colors.border} bg-gradient-to-br ${colors.wash} to-[#0b192a]/90 p-6 sm:p-8`}>
                  <div className="flex items-start justify-between gap-5">
                    <span className={`grid size-11 place-items-center border ${colors.border} bg-[#07111f]/50 ${colors.text}`}>
                      <Icon className="size-5" />
                    </span>
                    <span className={`font-mono text-[9px] uppercase tracking-[0.16em] ${colors.text}`}>{group.code}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.03em] text-[#f2f7fc]">{group.label}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-[#7f98b1]">{group.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span key={skill} className="skill-chip">
                        <span className={`size-1 ${colors.dot}`} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14" delay={0.1}>
          <div className="education-panel relative overflow-hidden border border-white/10 bg-[#07111f]/76 p-7 sm:p-9">
            <div className="absolute inset-y-0 right-0 hidden w-1/3 tech-grid opacity-25 sm:block" />
            <div className="relative z-10 grid gap-8 md:grid-cols-[auto_1fr_auto] md:items-center">
              <span className="grid size-14 place-items-center border border-[#37a9ff]/30 bg-[#37a9ff]/7 text-[#54b7ff]">
                <GraduationCap className="size-6" />
              </span>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#ff9a59]">Education / EDU-01</div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#f2f7fc]">Bachelor of Science — Physical Science</h3>
                <p className="mt-2 text-sm leading-6 text-[#8da4bc]">Eastern University of Sri Lanka · Computer Science, Mathematics, Statistics</p>
              </div>
              <div className="border-l border-white/10 pl-5 md:max-w-[240px]">
                <div className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#d7e4f2]">Sep 2020 — Present</div>
                <p className="mt-2 text-xs leading-5 text-[#7189a3]">Academically completed; awaiting official transcript.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/8 bg-[#07111f] py-24 sm:py-32 lg:py-36">
      <img src={ASSETS.contact} alt="" className="contact-art absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#07111f_0%,rgba(7,17,31,.93)_48%,rgba(7,17,31,.62)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#07111f_0%,transparent_60%,#07111f_100%)]" />
      <div className="tech-grid absolute inset-0 opacity-15" />

      <div className="container relative z-10">
        <Reveal>
          <SectionLabel index="04" label="Contact / Open channel" />
        </Reveal>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <Reveal>
            <h2 className="max-w-4xl font-display text-5xl font-semibold leading-[.96] tracking-[-0.06em] text-[#f2f7fc] sm:text-6xl lg:text-7xl">
              Let’s make production boring—in the best way.
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#93a9c0] sm:text-lg">
              For cloud operations, Java engineering, production reliability, or full-stack collaboration, the clearest route starts with a conversation.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="mailto:kasunmahendra159@gmail.com" className="primary-cta group">
                <Mail className="size-4" />
                Send an email
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/kasun-mahendra-6970121b9"
                target="_blank"
                rel="noreferrer"
                className="secondary-cta group"
              >
                <Linkedin className="size-4" />
                LinkedIn
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="contact-panel border border-[#37a9ff]/25 bg-[#081521]/82 p-6 backdrop-blur-md sm:p-8 signal-brackets">
              <div className="flex items-center justify-between border-b border-white/8 pb-5">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7189a3]">Contact route</div>
                  <div className="mt-2 font-display text-xl font-semibold text-[#f2f7fc]">Direct channels</div>
                </div>
                <Network className="size-5 text-[#37a9ff]" />
              </div>

              <div className="mt-2">
                <a href="mailto:kasunmahendra159@gmail.com" className="contact-row group">
                  <span className="grid size-10 place-items-center border border-white/10 bg-white/[.025] text-[#54b7ff]">
                    <Mail className="size-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-[#617b96]">Email</span>
                    <span className="mt-1 block break-all text-sm text-[#d7e4f2] group-hover:text-white">kasunmahendra159@gmail.com</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 text-[#617b96] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#37a9ff]" />
                </a>

                <a href="tel:+94766864751" className="contact-row group">
                  <span className="grid size-10 place-items-center border border-white/10 bg-white/[.025] text-[#ff9a59]">
                    <Phone className="size-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-[#617b96]">Phone</span>
                    <span className="mt-1 block text-sm text-[#d7e4f2] group-hover:text-white">+94 76 686 4751</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 text-[#617b96] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#37a9ff]" />
                </a>

                <div className="contact-row">
                  <span className="grid size-10 place-items-center border border-white/10 bg-white/[.025] text-[#d7e4f2]">
                    <MapPin className="size-4" />
                  </span>
                  <span>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-[#617b96]">Location</span>
                    <span className="mt-1 block text-sm text-[#d7e4f2]">Bibile, Sri Lanka</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <footer className="mt-20 flex flex-col gap-6 border-t border-white/9 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <Brand compact />
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#5e7791]">
            © {new Date().getFullYear()} Kasun Mahendra · Built around dependable systems.
          </p>
          <a href="#home" className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#7e97b1] transition-colors hover:text-[#37a9ff]">
            Return to top <ArrowUpRight className="size-3.5" />
          </a>
        </footer>
      </div>
    </section>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-shell min-h-screen bg-[#07111f] text-[#f2f7fc]">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navigation activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
