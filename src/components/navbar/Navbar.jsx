import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { FaMoon, FaSun } from "react-icons/fa";
import { navLinks, socials } from "../../constants";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar() {
  const { isDark, setIsDark } = useTheme();
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <h1 className="font-syne font-bold text-xl text-teal tracking-tight">
          Micheal<span className="text-white">.</span>
        </h1>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ id, title, link }) => (
            <li key={id}>
              <Link
                to={link}
                spy smooth offset={-70} duration={500}
                className="text-sm font-medium text-muted hover:text-teal transition-colors duration-200 cursor-pointer"
                activeClass="text-teal"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-teal hover:border-teal/50 transition-all duration-200"
          >
            {isDark ? <FaSun size={14} /> : <FaMoon size={14} />}
          </button>

          <button
            className="md:hidden text-muted hover:text-teal transition-colors"
            onClick={() => setShowMenu(!showMenu)}
          >
            {showMenu ? <MdClose size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {showMenu && (
        <div className="md:hidden bg-secondary border-t border-white/5 px-6 py-6 flex flex-col gap-6">
          <ul className="flex flex-col gap-4">
            {navLinks.map(({ id, title, link }) => (
              <li key={id}>
                <Link
                  to={link} spy smooth offset={-70} duration={500}
                  onClick={() => setShowMenu(false)}
                  className="text-sm font-medium text-muted hover:text-teal transition-colors cursor-pointer"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-4">
            {socials.map(({ id, icon: Icon, link, label }) => (
              <a key={id} href={link} target="_blank" rel="noreferrer"
                className="text-muted hover:text-teal transition-colors"
                aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}