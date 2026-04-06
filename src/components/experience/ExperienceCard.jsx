import { motion } from "framer-motion";

export default function ExperienceCard({ exp, index = 0 }) {
  if (!exp) return null;
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-teal border-2 border-primary" />
      {index !== 2 && (
        <div className="absolute left-1.5 top-4 w-px h-full bg-white/10" />
      )}

      <div className="card-base">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-syne font-bold text-white text-base">
              {exp.role}
            </h3>
            <p className="text-teal text-sm font-medium">{exp.company}</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-muted">{exp.period}</span>
            <p className="text-xs text-muted">{exp.location}</p>
          </div>
        </div>
        <p className="text-muted text-sm leading-relaxed font-light mb-3">
          {exp.des}
        </p>
        <div className="flex flex-wrap gap-2">
          {exp?.tags?.map((tag, i) => (
            <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-muted border border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}