import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaDownload, FaArrowDown } from "react-icons/fa";
import { socials } from "../../constants";

const roles = [
  "Frontend Developer",
  "PharmD Student",
  "Healthtech Builder",
  "AI App Creator",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(45,212,191,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(45,212,191,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-teal/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal/3 rounded-full blur-3xl pointer-events-none" />

      <div className="section-wrapper relative z-10 w-full">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6 animate-fadeIn">
            <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-teal">
              Available for hire
            </span>
          </div>

          <h1 className="font-syne font-bold text-5xl md:text-7xl leading-tight mb-4 animate-fadeUp">
            Hi, I'm{" "}
            <span className="text-teal">Micheal</span>
            <br />
            Akintelure
          </h1>

          <div className="flex items-center gap-2 mb-6 h-10">
            <span className="font-syne text-xl md:text-2xl font-semibold text-white/80">
              {displayed}
            </span>
            <span className="w-0.5 h-6 bg-teal animate-blink" />
          </div>

          <p className="text-muted text-base md:text-lg leading-relaxed max-w-2xl mb-8 animate-fadeUp font-light">
            I'm a 4th year PharmD student at FUOYE who builds AI-powered healthtech web apps.
            I bridge the gap between clinical pharmacy and software engineering — creating tools
            that most developers can't because they don't understand the medical side.
          </p>

          <div className="flex flex-wrap gap-4 mb-12 animate-fadeUp">
            <Link to="projects" spy smooth offset={-70} duration={500}>
              <button className="btn-primary">
                View My Work
                <FaArrowDown size={14} />
              </button>
            </Link>
            <a href="/resume.pdf" download>
              <button className="btn-outline">
                Download CV
                <FaDownload size={14} />
              </button>
            </a>
          </div>

          <div className="flex items-center gap-6 animate-fadeIn">
            {socials.map(({ id, icon: Icon, link, label }) => (
              <a key={id} href={link} target="_blank" rel="noreferrer"
                className="text-muted hover:text-teal transition-all duration-200 hover:-translate-y-1"
                aria-label={label}>
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <FaArrowDown className="text-teal/50" size={16} />
      </div>
    </section>
  );
}