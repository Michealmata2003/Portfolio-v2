import { motion } from "framer-motion";
import ExperienceCard from "./ExperienceCard";
import { experiences } from "../../constants";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-white/5">
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="section-tag">Experience</span>
          <h2 className="section-title">Where I've worked</h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}