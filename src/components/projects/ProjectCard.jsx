import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard({ project, index }) {
    if (!project) return null; // 🚑 prevents crash completely

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`card-base group relative overflow-hidden flex flex-col gap-4 ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      {project.featured && (
        <span className="absolute top-4 right-4 text-xs font-semibold bg-teal/15 text-teal border border-teal/30 px-2 py-1 rounded-full">
          Featured
        </span>
      )}

      <div>
        <h3 className="font-syne font-bold text-lg text-white group-hover:text-teal transition-colors duration-200 mb-2 pr-16">
          {project.title}
        </h3>
        <p className="text-muted text-sm leading-relaxed font-light">
          {project.des}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag, i) => (
          <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-muted border border-white/5">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-auto pt-2 border-t border-white/5">
        <a href={project.github} target="_blank" rel="noreferrer"
          className="flex items-center gap-1.5 text-xs text-muted hover:text-teal transition-colors">
          <FaGithub size={14} /> Code
        </a>
        {project.live !== "#" && (
          <a href={project.live} target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted hover:text-teal transition-colors">
            <FaExternalLinkAlt size={12} /> Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}