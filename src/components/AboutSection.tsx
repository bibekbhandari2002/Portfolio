import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MapPin, BookText, GraduationCap } from 'lucide-react';

const links = [
  { icon: Mail, label: 'bibekavi22@gmail.com', href: 'mailto:bibekavi22@gmail.com' },
  { icon: Mail, label: 'bhandaribibek2002@gmail.com', href: 'mailto:bhandaribibek2002@gmail.com' },
  { icon: GraduationCap, label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=DjPTlqsAAAAJ&hl=en' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/abhinavbibek' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/bibek-bhandari/' },
  { icon: BookText, label: 'Medium', href: 'https://medium.com/@bibekavi22' },
];

const interests = [
  'Trustworthy and reliable AI',
  'Robustness of ML systems',
  'Adversarial machine learning',
  'LLM and agent security',
  'Secure multi-agent systems',
  'Cryptographic controls for agent tool use',
  'Zero-trust architectures',
  'Privacy-preserving learning',
];

export const AboutSection = () => {
  return (
    <section id="aboutme" className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-[1.45fr_1fr] gap-12 md:gap-14 items-center">
          {/* Intro text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-foreground">
              Bibek Bhandari
            </h1>
            <p className="mt-3 text-muted-foreground">
              Trustworthy and reliable AI
            </p>

            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-foreground/85">
              <p>
                I finished my B.Tech in Computer Science and Engineering at SRM University AP, India, and I'm now
                back in Kathmandu, Nepal. My research is about making AI systems trustworthy and reliable, especially when someone is
                actively trying to make them fail. I want to understand how models and agents behave under
                attack, why their safeguards break, and what it takes to build systems people can actually
                depend on.
              </p>
              <p>
                Right now I'm working in{' '}
                <a
                  href="https://experts.deakin.edu.au/28663-gang-li"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground font-medium link-underline"
                >
                  Prof. Gang Li
                </a>'s group at the{' '}
                <a href="https://www.tulip.academy/" target="_blank" rel="noopener noreferrer" className="link-underline">
                  TULIP Lab
                </a>, Deakin University, on dynamic intervention for misinformation mitigation, together with{' '}
                <a
                  href="https://scholar.google.com/citations?user=p0yOypYAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  Xiaojuan Cheng
                </a>, a PhD candidate at the Deakin Cyber Research and Innovation Centre. Before this I worked with Prof. Li on backdoor persistence in
                continual learning. At SRM, I worked on federated
                learning on adversarial settings, and next on how AI agents from different
                organizations can exchange messages in zero-trust architecture.
              </p>
              <p>
                For about a year and a half I also worked as an AI engineer building LLM agents for a software company.
                 That is where I started caring about reliability because these systems get a lot of
                access, and there is usually very little checking what they do with it.
              </p>
              <p>I'm looking for graduate positions in trustworthy and reliable AI.</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <link.icon className="w-4 h-4 text-muted-foreground" />
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-1 md:order-2"
          >
            <div className="surface p-2.5 max-w-[260px] md:max-w-[380px] md:ml-auto">
              <img
                src="/images/portrait.webp"
                alt="Portrait of Bibek Bhandari"
                width={778}
                height={1000}
                className="w-full h-auto rounded-xl bg-secondary"
              />
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground md:justify-end">
              <MapPin className="w-4 h-4" />
              Kathmandu, Nepal
            </p>
          </motion.div>
        </div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 pt-10 border-t border-border"
        >
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary mb-4">Research interests</p>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span
                key={interest}
                className="px-3 py-1.5 rounded-full border border-border bg-card text-sm text-foreground/80"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
