import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const ref = useReveal();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1200);
  };

  const handleChange = (key: keyof typeof form, val: string) =>
    setForm({ ...form, [key]: val });

  return (
    <section id="contact" className="py-28 bg-[#0d1621]" aria-labelledby="contact-heading">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="section-label">Contact</span>
          <h2
            id="contact-heading"
            className="font-display font-bold text-white"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
          >
            Let's{' '}
            <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Build Together</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            aria-label="Contact form"
            noValidate
          >
            <input
              className="form-input"
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
              aria-label="Your name"
              autoComplete="name"
            />
            <input
              className="form-input"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              required
              aria-label="Your email address"
              autoComplete="email"
            />
            <input
              className="form-input"
              type="tel"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              aria-label="Your phone number"
              autoComplete="tel"
            />
            <textarea
              className="form-input resize-none"
              rows={5}
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={(e) => handleChange('message', e.target.value)}
              required
              aria-label="Your project details"
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="btn-gold flex-1 justify-center"
                disabled={loading}
                aria-label="Send message"
              >
                <Send size={16} aria-hidden="true" />
                {loading ? 'Sending…' : 'Send Message'}
              </button>
              <a
                href="https://wa.me/8801XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1 justify-center"
                aria-label="Contact via WhatsApp"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            {sent && (
              <div
                className="rounded-lg p-4 text-center text-sm font-semibold"
                style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#4ade80' }}
                role="alert"
                aria-live="polite"
              >
                ✓ Message sent! We'll get back to you within 24 hours.
              </div>
            )}
          </form>

          {/* Info + Map */}
          <div>
            <div className="flex flex-col gap-5 mb-6">
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(212,175,55,0.1)' }}
                  aria-hidden="true"
                >
                  <MapPin size={18} style={{ color: 'var(--gold)' }} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(212,175,55,0.1)' }}
                  aria-hidden="true"
                >
                  <Phone size={18} style={{ color: 'var(--gold)' }} />
                </div>
                <div>
                  <a href="tel:+8801XXXXXXXXX" className="text-slate-300 text-sm hover:text-[#D4AF37] transition-colors">
                    +880 1XXX-XXXXXX
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(212,175,55,0.1)' }}
                  aria-hidden="true"
                >
                  <Mail size={18} style={{ color: 'var(--gold)' }} />
                </div>
                <div>
                  <a href="mailto:info@precisionstructures.com" className="text-slate-300 text-sm hover:text-[#D4AF37] transition-colors">
                    info@precisionstructures.com
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded map */}
            <div className="rounded-xl overflow-hidden" style={{ height: 280, border: '1px solid rgba(255,255,255,0.1)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116918.07659574077!2d90.34497135!3d23.7806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1720000000000!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(30%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office location — Dhaka, Bangladesh"
                aria-label="Map showing office location in Dhaka, Bangladesh"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
