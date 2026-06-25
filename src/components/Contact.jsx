import { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { personal } from '../data/portfolio';

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Opens mailto with form content
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const contacts = [
    { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { icon: Github, label: 'GitHub', value: 'chhitizsrivastava51-beep', href: personal.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'chhitiz-srivastava', href: personal.linkedin },
    { icon: MapPin, label: 'Location', value: 'Prayagraj, UP, India', href: null },
  ];

  return (
    <section id="contact" className="py-24 px-5 sm:px-8 bg-surface/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`mb-16 text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-xs font-mono text-amber-DEFAULT tracking-widest uppercase mb-3">// contact</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-text mb-4">
            Let's Build Something{' '}
            <span className="amber-gradient">Amazing Together</span>
          </h2>
          <p className="text-muted max-w-md mx-auto">
            Open to SDE internships, research collaborations, and interesting projects.
            Let's connect.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="text-sm font-semibold text-text mb-6">Reach Me Directly</h3>
            <div className="space-y-3 mb-8">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-xl border border-border bg-surface card-hover">
                  <div className="w-9 h-9 rounded-lg bg-amber-glow border border-amber-DEFAULT/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-amber-DEFAULT" />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="text-sm text-text hover:text-amber-DEFAULT transition-colors duration-200 font-medium"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-text font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick links */}
            <div className="flex gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-border text-sm text-muted hover:text-text hover:border-amber-DEFAULT/40 transition-all duration-200"
              >
                <Github size={15} /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-border text-sm text-muted hover:text-text hover:border-amber-DEFAULT/40 transition-all duration-200"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-muted block mb-1.5">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-text text-sm placeholder-border focus:outline-none focus:border-amber-DEFAULT/60 transition-colors duration-200"
                />
              </div>
              <div>
                <label className="text-xs text-muted block mb-1.5">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-text text-sm placeholder-border focus:outline-none focus:border-amber-DEFAULT/60 transition-colors duration-200"
                />
              </div>
              <div>
                <label className="text-xs text-muted block mb-1.5">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about the opportunity or project..."
                  className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-text text-sm placeholder-border focus:outline-none focus:border-amber-DEFAULT/60 transition-colors duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-amber text-bg text-sm font-semibold hover:bg-amber-dim transition-colors duration-200"
              >
                {sent ? (
                  <>
                    <CheckCircle size={15} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
