import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projects } from "../../constants";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-white/5">
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="section-tag">Projects</span>
          <h2 className="section-title">Things I've built</h2>
          <p className="text-muted max-w-xl mx-auto font-light">
            A mix of AI healthtech projects and real client work — each one
            combining my pharmacy knowledge with frontend engineering
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects?.filter(Boolean).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
