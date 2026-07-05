"use client";
import { useState } from "react";
import { useLenis } from "@studio-freight/react-lenis";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Award, Briefcase, GraduationCap, Code } from "lucide-react";

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Time and Phase indicator tied to scroll progress
function TimeIndicator() {
  const [timeStr, setTimeStr] = useState("05:30 AM");
  const [phase, setPhase] = useState("Sunrise");

  useLenis((lenis) => {
    const p = lenis.progress;
    let currentPhase = "Sunrise";
    let hour = 5.5; // 5:30 AM in hours (5 + 30/60)

    if (p <= 0.15) {
      currentPhase = "Sunrise";
      hour = 5.5 + (p / 0.15) * 2.5; // 5.5 -> 8.0
    } else if (p <= 0.35) {
      currentPhase = "Morning Forest";
      hour = 8.0 + ((p - 0.15) / 0.2) * 3.0; // 8.0 -> 11.0
    } else if (p <= 0.55) {
      currentPhase = "Floating Islands";
      hour = 11.0 + ((p - 0.35) / 0.2) * 6.0; // 11.0 -> 17.0 (5:00 PM)
    } else if (p <= 0.75) {
      currentPhase = "Golden City";
      hour = 17.0 + ((p - 0.55) / 0.2) * 1.75; // 17.0 -> 18.75 (6:45 PM)
    } else if (p <= 0.9) {
      currentPhase = "Sunset Cliff";
      hour = 18.75 + ((p - 0.75) / 0.15) * 1.25; // 18.75 -> 20.0 (8:00 PM)
    } else {
      currentPhase = "Night Ocean";
      hour = 20.0 + ((p - 0.9) / 0.1) * 2.0; // 20.0 -> 22.0 (10:00 PM)
    }

    const h = Math.floor(hour);
    const m = Math.floor((hour - h) * 60);
    const mStr = m.toString().padStart(2, "0");
    const isPm = h >= 12;
    const h12 = h % 12 === 0 ? 12 : h % 12;
    const ampm = isPm ? "PM" : "AM";

    setTimeStr(`${h12}:${mStr} ${ampm}`);
    setPhase(currentPhase);
  });

  return (
    <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-md shadow-lg select-none">
      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_#f59e0b]"></span>
      <span className="text-xs font-mono uppercase tracking-widest text-white font-medium">
        {phase} <span className="text-neutral-500">|</span> {timeStr}
      </span>
    </div>
  );
}

export default function Overlay() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const projects = [
    {
      title: "Welfi",
      stack: "Node.js, React, Blockchain, FastAPI, Solidity",
      desc: "Decentralized civic fund distribution platform featuring custom Solidity smart contracts that lock and automatically release public funds based on cryptographically verified milestones. Won 1st Place at Invasion Hackathon (April 2026).",
      link: "#",
      featured: true,
    },
    {
      title: "AeroGuard",
      stack: "React, FastAPI, Python, Scikit-learn, Chart.js",
      desc: "Real-time air quality forecasting dashboard running time-series machine learning models to forecast pollution spikes. 1st Place at Hack-AI-Thon (January 2026).",
      link: "#",
      featured: true,
    },
    {
      title: "Paydence",
      stack: "React, AI Negotiator, SQL, Python, XGBoost",
      desc: "AI-driven debt-tracking platform featuring an intelligent conversational negotiator that automates personalized repayment workflows. Top 6 Genesis Hackathon.",
      link: "#",
      featured: false,
    },
    {
      title: "Ciclo",
      stack: "React, Node.js, Express, MongoDB, Google Maps API",
      desc: "Smart waste management platform optimizing urban recycling routes through route optimization engine integration, reducing carbon footprint.",
      link: "#",
      featured: false,
    },
    {
      title: "Jankalyan",
      stack: "Flutter, Node.js, Express, MongoDB, Tailwind CSS",
      desc: "Rural welfare and public utility simulation mapping population demographics against government schemes to optimize distribution. Top 10 GDG Hackathon.",
      link: "#",
      featured: false,
    },
    {
      title: "Analytics Dashboard",
      stack: "PERN Stack, Tailwind CSS, Vercel",
      desc: "Full-stack inventory tracking system built with Postgres automated query triggers for real-time logistics tracking and discrepancy alerts.",
      link: "#",
      featured: false,
    },
  ];

  return (
    <div className="relative z-10 w-full min-h-screen text-white select-none">
      {/* 1. NAVIGATION HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 md:px-16 pointer-events-auto">
        <button 
          onClick={() => scrollTo("hero")}
          className="text-2xl font-bold tracking-wider font-display text-white hover:opacity-80 transition cursor-pointer"
        >
          SRUTI
        </button>
        <nav className="hidden md:flex items-center gap-8">
          {["about", "skills", "projects", "experience", "contact"].map((section) => (
            <button
              key={section}
              onClick={() => scrollTo(section)}
              className="text-sm font-semibold tracking-widest text-neutral-300 hover:text-white uppercase transition duration-200 cursor-pointer"
            >
              {section}
            </button>
          ))}
        </nav>
        <TimeIndicator />
      </header>

      {/* 2. HERO SECTION */}
      <section
        id="hero"
        className="w-full h-screen flex flex-col justify-between px-8 py-24 md:px-16 md:py-32 items-center text-center relative"
      >
        <div /> {/* Spacer */}
        <div className="max-w-3xl flex flex-col items-center gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-bold tracking-tight font-display bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent"
          >
            SRUTI
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl font-medium text-neutral-200 leading-relaxed tracking-wide"
          >
            I build immersive digital experiences that blend design, code and creativity.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            onClick={() => scrollTo("projects")}
            className="mt-6 px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-neutral-200 transition duration-300 pointer-events-auto flex items-center gap-2 cursor-pointer shadow-xl hover:shadow-white/20"
          >
            Explore My Work <ArrowUpRight size={18} />
          </motion.button>
        </div>
        <div className="text-neutral-300 text-xs font-semibold uppercase tracking-widest animate-bounce">
          Scroll to explore
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section
        id="about"
        className="w-full min-h-screen flex items-center justify-center px-8 md:px-16 py-24 relative"
      >
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3 text-emerald-400 font-mono text-sm font-semibold tracking-widest uppercase">
              <GraduationCap size={18} /> About Me
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
              Information Technology Undergraduate & Developer
            </h2>
            <p className="text-neutral-200 leading-relaxed font-normal text-base md:text-lg">
              Detail-oriented engineer undergraduate with hands-on experience building full-stack web and mobile applications using React, Node.js, and FastAPI. Passionate about resolving complex problems, building clean visual interfaces, and optimizing database transactions.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-neutral-300 border-t border-white/15 pt-4 mt-2">
              <div>
                <span className="text-white block font-sans text-xl font-bold">9.89</span>
                AGGREGATE SGPI
              </div>
              <div className="h-8 w-px bg-white/15"></div>
              <div>
                <span className="text-white block font-sans text-xl font-bold">VESIT</span>
                MUMBAI (B.E. IT)
              </div>
            </div>
          </div>
          
          <div className="md:col-span-5 w-full flex justify-end">
            <div className="w-full max-w-sm rounded-2xl p-8 flex flex-col gap-6 glass-panel">
              <h3 className="text-xl font-semibold tracking-wide">Core Objective</h3>
              <p className="text-sm leading-relaxed text-neutral-300 font-normal">
                Seeking to leverage robust software engineering and problem-solving skills to deliver high-performance scalable solutions as a software development intern.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex justify-between items-center text-xs font-mono border-b border-white/10 pb-2">
                  <span className="text-neutral-400">RESIDENCE</span>
                  <span className="text-white font-medium">MUMBAI, INDIA</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono border-b border-white/10 pb-2">
                  <span className="text-neutral-400">UNIVERSITY</span>
                  <span className="text-white font-medium">VESIT</span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-neutral-400">LANGUAGES</span>
                  <span className="text-white font-medium">ENGLISH, GERMAN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SKILLS SECTION */}
      <section
        id="skills"
        className="w-full min-h-screen flex items-center justify-center px-8 md:px-16 py-24 relative"
      >
        <div className="max-w-4xl w-full flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-cyan-400 font-mono text-sm font-semibold tracking-widest uppercase">
              <Code size={18} /> Expertise
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
              Technical Arsenal
            </h2>
            <p className="text-neutral-300 font-normal max-w-xl text-sm md:text-base">
              My technical expertise spans modern frontend design, backend APIs, data pipelines, and database management. Each floating 3D shape represents a core stack element.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "HTML / CSS",
                shape: "Monolith & Prism",
                desc: "Semantic HTML5, advanced layouts, vanilla CSS variables, animations, and high-fidelity responsive design.",
                color: "border-orange-500/20 hover:border-orange-500/40 bg-orange-500/10",
              },
              {
                title: "JavaScript / React",
                shape: "Orb & Rings",
                desc: "Interactive Single Page Applications, state management, hooks, Next.js framework, and R3F interactive setups.",
                color: "border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/10",
              },
              {
                title: "Python / DBs",
                shape: "Sculpture & Cube",
                desc: "FastAPI backends, scikit-learn models, PostgreSQL query structures, relational transactions, and MongoDB modeling.",
                color: "border-emerald-500/20 hover:border-emerald-500/40 bg-emerald-500/10",
              },
            ].map((skill, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4 ${skill.color}`}
              >
                <div className="text-lg font-bold tracking-wide">{skill.title}</div>
                <div className="text-xs font-mono text-neutral-300 tracking-wider uppercase font-semibold">Scene Asset: {skill.shape}</div>
                <p className="text-sm leading-relaxed text-neutral-200 font-normal">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS SECTION */}
      <section
        id="projects"
        className="w-full min-h-screen flex flex-col justify-center px-8 md:px-16 py-24 relative"
      >
        <div className="max-w-5xl w-full mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-amber-500 font-mono text-sm font-semibold tracking-widest uppercase">
              <Award size={18} /> Creations
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
              Selected Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pointer-events-auto">
            {projects.map((proj, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl p-6 flex flex-col justify-between gap-6 cursor-pointer hover:border-amber-500/40 transition-all duration-300 glass-panel"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-neutral-300 tracking-wider font-semibold">
                      {proj.featured ? "HACKATHON WINNER" : "SYSTEM BUILD"}
                    </span>
                    <ArrowUpRight size={18} className="text-neutral-300 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-wide">{proj.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-200 font-normal">
                    {proj.desc}
                  </p>
                </div>
                <div className="text-xs font-mono text-amber-500 font-bold tracking-wider">
                  {proj.stack}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPERIENCE SECTION */}
      <section
        id="experience"
        className="w-full min-h-screen flex flex-col justify-center px-8 md:px-16 py-24 relative"
      >
        <div className="max-w-4xl w-full mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-purple-400 font-mono text-sm font-semibold tracking-widest uppercase">
              <Briefcase size={18} /> Experience
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white leading-tight">
              Career Timeline
            </h2>
          </div>

          <div className="relative border-l border-white/20 pl-6 ml-4 flex flex-col gap-10">
            {[
              {
                role: "Creative Intern",
                org: "Training & Placement Cell, VESIT",
                duration: "October 2025 - Present",
                desc: "Engineered high-impact promotional materials, visual presentation decks, and layouts for placement reporting supporting over 500+ undergraduate placements.",
              },
              {
                role: "Junior WebTech Officer",
                org: "Computer Society of India (CSI), VESIT",
                duration: "October 2025 - April 2026",
                desc: "Maintained staging pipelines using GitHub, resolved caching limits, and built custom high-fidelity responsive UI event interfaces in React and Tailwind CSS.",
              },
              {
                role: "Technical Lead & Educator",
                org: "Direction Classes",
                duration: "May 2025 - August 2025",
                desc: "Created academic systems for Java algorithms and mathematics training. Deployed a promotional site for Chemistry crash courses utilizing custom SEO structures.",
              },
            ].map((exp, idx) => (
              <div key={idx} className="relative group">
                {/* Node circle on timeline */}
                <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border border-white/40 bg-black group-hover:border-purple-400 transition-colors" />
                
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-mono text-neutral-300 font-semibold">{exp.duration}</span>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <h4 className="text-sm font-mono text-purple-400 font-bold">{exp.org}</h4>
                  <p className="text-sm leading-relaxed text-neutral-200 font-normal mt-2 max-w-2xl">
                    {exp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section
        id="contact"
        className="w-full min-h-screen flex flex-col justify-between px-8 py-24 md:px-16 md:py-32 relative"
      >
        <div /> {/* Spacer */}
        <div className="max-w-lg w-full mx-auto rounded-2xl p-8 flex flex-col gap-6 pointer-events-auto glass-panel">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-bold font-display tracking-tight text-white">Let's Connect</h2>
            <p className="text-sm text-neutral-300 font-normal">
              Interested in collaborating, hiring, or discussing projects? Drop a message below.
            </p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-mono text-neutral-300 font-bold uppercase tracking-wider">Name</label>
              <input
                type="text"
                className="px-4 py-2.5 rounded-lg border border-white/15 bg-neutral-950/60 text-white text-sm font-medium focus:outline-none focus:border-cyan-500/50"
                placeholder="Your Name"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-mono text-neutral-300 font-bold uppercase tracking-wider">Email</label>
              <input
                type="email"
                className="px-4 py-2.5 rounded-lg border border-white/15 bg-neutral-950/60 text-white text-sm font-medium focus:outline-none focus:border-cyan-500/50"
                placeholder="yourname@email.com"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-mono text-neutral-300 font-bold uppercase tracking-wider">Message</label>
              <textarea
                rows={4}
                className="px-4 py-2.5 rounded-lg border border-white/15 bg-neutral-950/60 text-white text-sm font-medium focus:outline-none focus:border-cyan-500/50 resize-none"
                placeholder="Say hello..."
                required
              />
            </div>
            <button
              type="submit"
              className="mt-2 w-full py-3.5 rounded-lg bg-white text-black font-bold hover:bg-neutral-200 transition duration-300 cursor-pointer text-sm shadow-md"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Footer info & Social Links */}
        <footer className="w-full flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/15 pt-8 pointer-events-auto">
          <div className="text-xs font-medium text-neutral-400">
            © {new Date().getFullYear()} SRUTI BALIGA. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-white transition duration-200"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-white transition duration-200"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="mailto:srutibaliga@gmail.com"
              className="text-neutral-300 hover:text-white transition duration-200"
            >
              <Mail size={20} />
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}
