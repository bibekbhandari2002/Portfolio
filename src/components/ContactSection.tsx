import { useState, useRef, FormEvent, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Linkedin, Github, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import emailjs from '@emailjs/browser';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

const RATE_LIMIT_KEY = 'contact_last_submit';
const RATE_LIMIT_MS = 60_000; // 1 minute


export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  



  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
  const lastSubmit = Number(localStorage.getItem(RATE_LIMIT_KEY));
if (lastSubmit && Date.now() - lastSubmit < RATE_LIMIT_MS) {
  setSubmitStatus('error');
  setIsSubmitting(false);
  return;
}
  setIsSubmitting(true);
  setSubmitStatus('idle');

  const form = formRef.current;
  if (!form) {
    setIsSubmitting(false);
    return;
  }

  const formData = new FormData(form);

  // (3) Honeypot check
  const company = formData.get('company') as string;
  if (company) {
    // Bot detected – silently exit
    setIsSubmitting(false);
    return;
  }

  try {
    // (Optional) Fetch IP + location (unchanged)
    let ip = '', city = '', country = '';
    try {
      const res = await fetch('https://ipapi.co/json/');
      const data = await res.json();
      ip = data.ip;
      city = data.city;
      country = data.country_name;
    } catch {}

    // Attach extra fields to form for EmailJS
    formData.append('ip', ip);
    formData.append('location', `${city}, ${country}`);

    await emailjs.sendForm(
  SERVICE_ID,
  TEMPLATE_ID,
  form,
  PUBLIC_KEY
);


    setSubmitStatus('success');
    localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
    form.reset();
  } catch (error) {
    console.error('Form submission error:', error);
    setSubmitStatus('error');
  } finally {
    setIsSubmitting(false);
  }
};



  return (
    <section id="contact" className="pt-20 sm:pt-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description="Email is the best way to reach me. The form below sends to the same inbox."
        />

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-[15px]"
          >
            <div>
              <p className="text-sm text-muted-foreground mb-1">Email</p>
              <div className="flex flex-col gap-2">
                {['bibekavi22@gmail.com', 'bhandaribibek2002@gmail.com'].map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p className="flex items-center gap-2 text-foreground">
                <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
                Kathmandu, Nepal
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Elsewhere</p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/abhinavbibek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/bibek-bhandari/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              name="contactus"
              method="POST"
              data-netlify="true"
              className="surface p-6 sm:p-8 space-y-5"
            >
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />
              <input type="hidden" name="form-name" value="contactus" />

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea id="message" name="message" required rows={5} className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all resize-none" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send message
                  </>
                )}
              </button>

              {/* Status messages */}
              {submitStatus === 'success' && (
                <p className="flex items-center gap-2 text-sm text-primary">
                  <CheckCircle className="w-4 h-4" />
                  Thanks, your message has been sent. I'll reply by email.
                </p>
              )}

              {submitStatus === 'error' && (
                <p className="flex items-center gap-2 text-sm text-destructive">
                  <XCircle className="w-4 h-4" />
                  The message couldn't be sent. Please try again in a minute, or email me directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 border-t border-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row gap-2 justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Bibek Bhandari</p>
          <p>Kathmandu, Nepal</p>
        </div>
      </footer>
    </section>
  );
};
