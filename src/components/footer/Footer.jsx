import { FaHeart } from "react-icons/fa";
import { socials } from "../../constants";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm flex items-center gap-1.5">
          Built with <FaHeart className="text-teal" size={12} /> by{" "}
          <span className="text-teal font-medium">Micheal Akintelure</span>
        </p>

        <div className="flex gap-4">
          {socials.map(({ id, icon: Icon, link, label }) => (
            <a key={id} href={link} target="_blank" rel="noreferrer"
              className="text-muted hover:text-teal transition-colors"
              aria-label={label}>
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="text-muted2 text-xs">
          © {new Date().getFullYear()} — PharmD Student & Frontend Developer
        </p>
      </div>
    </footer>
  );
}