import { motion } from "framer-motion";
import { techStack } from "../../constants";

export default function Stack() {
  return (
    <section id="stack" className="border-t border-white/5">
      <div className="section-wrapper">
        <div className="text-center mb-12">
          <span className="section-tag">Tech Stack</span>
          <h2 className="section-title">Tools I build with</h2>
          <p className="text-muted max-w-xl mx-auto font-light">
            Technologies I use to bring healthtech ideas to life
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {techStack.map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="card-base flex flex-col items-center gap-3 py-6 cursor-default"
            >
              <tech.icon size={28} style={{ color: tech.color }} />
              <span className="text-xs text-muted font-medium text-center">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}