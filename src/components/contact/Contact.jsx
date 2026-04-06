import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaPaperPlane } from "react-icons/fa";
import { socials } from "../../constants";

export default function Contact() {
  const [form, setForm] = useState({
    username: "", email: "", subject: "", message: ""
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSend = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.message)
      return setStatus({ type: "error", message: "Please fill all required fields." });

    setLoading(true);
    try {
      await emailjs.send("Micheal_Mata", "Portfolio_Contact", form, "RkJFDpANlwpiJltV7");
      setStatus({ type: "success", message: "Message sent successfully! I'll get back to you soon." });
      setForm({ username: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({ type: "error", message: "Failed to send. Please try again." });
    }
    setLoading(false);
  };

  return (
    <section id="contact" className="border-t border-white/5">
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Let's work together</h2>
          <p className="text-muted max-w-xl mx-auto font-light">
            Open to frontend roles, healthtech opportunities, and freelance projects.
            Drop me a message!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-syne font-bold text-white text-xl mb-2">
                Get in touch
              </h3>
              <p className="text-muted text-sm leading-relaxed font-light">
                Whether you have a role in mind, a project to discuss, or just
                want to connect — I'm always open to a conversation.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-widest uppercase text-teal">
                Find me on
              </p>
              <div className="flex gap-4">
                {socials.map(({ id, icon: Icon, link, label }) => (
                  <a key={id} href={link} target="_blank" rel="noreferrer"
                    className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-muted hover:text-teal hover:border-teal/50 transition-all duration-200"
                    aria-label={label}>
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="card-base">
              <p className="text-xs text-muted">Based in</p>
              <p className="text-white font-medium">Abuja, Nigeria 🇳🇬</p>
              <p className="text-xs text-muted mt-2">Open to remote worldwide</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSend} className="space-y-4">
              {status.message && (
                <div className={`text-sm px-4 py-3 rounded-lg ${
                  status.type === "error"
                    ? "bg-red-500/10 text-red-400 border border-red-500/20"
                    : "bg-teal/10 text-teal border border-teal/20"
                }`}>
                  {status.message}
                </div>
              )}

              {[
                { name: "username", label: "Name *", type: "text" },
                { name: "email", label: "Email *", type: "email" },
                { name: "subject", label: "Subject", type: "text" },
              ].map((field) => (
                <div key={field.name} className="space-y-1.5">
                  <label className="text-xs font-medium text-muted uppercase tracking-wide">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-card border border-white/5 rounded-lg text-white text-sm placeholder-muted2 focus:outline-none focus:border-teal/50 transition-colors"
                    placeholder={field.label.replace(" *", "")}
                  />
                </div>
              ))}

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted uppercase tracking-wide">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-card border border-white/5 rounded-lg text-white text-sm placeholder-muted2 focus:outline-none focus:border-teal/50 transition-colors resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
                <FaPaperPlane size={12} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}