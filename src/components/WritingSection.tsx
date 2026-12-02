import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const MEDIUM_PROFILE = "https://medium.com/@bibekavi22";

const articles = [
  {
    title: "You Can't Make an LLM Trustworthy. So Tie Its Hands Instead.",
    date: "Aug 2026",
    link: "https://medium.com/@bibekavi22/you-cant-make-an-llm-trustworthy-so-tie-its-hands-instead-a5e9c0830280"
  },
  {
    title: "AI Agents Don't Get Hacked. They Get Authorized. The New Vulnerability Class With No CVE",
    date: "Aug 2026",
    link: "https://medium.com/@bibekavi22/ai-agents-dont-get-hacked-they-get-authorized-the-new-vulnerability-class-with-no-cve-8fb935666150"
  },
  {
    title: "Federated Learning in the Real World Is Messy: Here's What Actually Breaks",
    date: "Apr 2026",
    link: "https://medium.com/@bibekavi22/federated-learning-in-the-real-world-is-messy-heres-what-actually-breaks-57bdee33cfed"
  },
  {
    title: "Data Is the New Attack Surface: Lessons from Modern Data Poisoning Attacks",
    date: "Jan 2026",
    link: "https://medium.com/@bibekavi22/data-is-the-new-attack-surface-lessons-from-modern-data-poisoning-attacks-4aed3f01709d"
  }
];

export const WritingSection = () => {
  return (
    <section id="blog" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Blog"
          title="Blog"
          description="I write on Medium about AI security and the problems I run into in my research."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {articles.map((article, index) => (
            <motion.a
              key={article.link}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group surface surface-hover p-6 flex flex-col"
            >
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                <span>Medium · {article.date}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <h3 className="font-serif text-xl font-medium tracking-tight text-foreground leading-snug group-hover:text-primary transition-colors">
                {article.title}
              </h3>
            </motion.a>
          ))}
        </div>

        <a
          href={MEDIUM_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
        >
          All posts on Medium
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
