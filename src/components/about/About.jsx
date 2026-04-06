import { motion } from "framer-motion";

const stats = [
  { value: "4th", label: "Year PharmD" },
  { value: "3+", label: "Years Coding" },
  { value: "10+", label: "Projects Built" },
  { value: "2", label: "Internships" },
];

export default function About() {
  return (
    <section id="about" className="border-t border-white/5">
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <span className="section-tag">About Me</span>
            <h2 className="section-title">
              A developer who actually<br />
              <span className="text-teal">understands healthcare</span>
            </h2>
            <div className="space-y-4 text-muted leading-relaxed font-light">
              <p>
                I'm Micheal Akintelure — a 4th year Doctor of Pharmacy student at
                Federal University Oye-Ekiti and a self-taught frontend developer
                with 3+ years of experience building web applications.
              </p>
              <p>
                My background in pharmaceutical sciences gives me a genuine edge
                in healthtech. When I build a drug interaction checker or a clinical
                note generator, I understand the medical context behind the code —
                not just the UI layer.
              </p>
              <p>
                I've interned at two tech companies, tutored developers at DevHoda,
                and built AI-powered apps that combine my two worlds. I'm actively
                looking for frontend or healthtech roles where I can bring both
                skill sets to the table.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card-base text-center"
                >
                  <p className="font-syne font-bold text-3xl text-teal">{stat.value}</p>
                  <p className="text-muted text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="card-base">
              <p className="text-xs font-semibold tracking-widest uppercase text-teal mb-3">
                Currently
              </p>
              <ul className="space-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                  Studying PharmD at FUOYE
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                  Building AI healthtech projects
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                  Open to frontend / healthtech roles
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                  Creating content on pharma + tech
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}