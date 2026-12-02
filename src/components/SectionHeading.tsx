import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeading = ({ eyebrow, title, description }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-12"
  >
    <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary mb-3">{eyebrow}</p>
    <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">{title}</h2>
    {description && <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">{description}</p>}
  </motion.div>
);
