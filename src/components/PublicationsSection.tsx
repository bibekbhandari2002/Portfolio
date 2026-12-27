import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const publications = [
  {
    authors: "Bhandari, B., Dhanuk, S. K. M., Shrestha, S., Khanduja, R. S., Ram, S. K., & Das, B. B.",
    title: "TAP-FL: Trust-Aware and Privacy-Preserving Federated Learning under Adversarial and Heterogeneous Settings",
    venue: "2026 IEEE International Conference on Industry 4.0, Artificial Intelligence, and Communications Technology (IAICT), pp. 219–226",
    status: "Published",
    links: [{ label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11620953/" }]
  },
  {
    authors: "Nalajala, A., Inturi, A. R., Sai N., V., Kumar, N., Mishra, P., & Bhandari, B.",
    title: "Trusted Boundary Protocol (TBP): A Unified Zero-Trust Architecture for Secure Agentic Intelligence",
    venue: "Second International Conference on Artificial Intelligence, Computation, Communication, and Network Security (AICCoNS 2026), to appear in AIP Conference Proceedings",
    status: "Accepted",
    links: [
      { label: "Paper page", href: "/papers/trusted-boundary-protocol/" },
      { label: "PDF (accepted manuscript)", href: "/papers/trusted-boundary-protocol/tbp-accepted-manuscript.pdf" }
    ]
  },
  {
    authors: "Bhandari, B., et al.",
    title: "GRAFT: Geometry-Preserved Representation-Anchored Frozen Trigger",
    venue: "Manuscript in preparation",
    status: "In preparation"
  }
];

// Bold my own name in the author list
const renderAuthors = (authors: string) => {
  const me = 'Bhandari, B.';
  const [before, after] = authors.split(me);
  return (
    <>
      {before}
      <span className="font-medium text-foreground">{me}</span>
      {after}
    </>
  );
};

export const PublicationsSection = () => {
  return (
    <section id="publications" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Publications" title="Papers" description="Conference papers and work in progress." />

        <ol className="divide-y divide-border border-y border-border">
          {publications.map((pub, index) => (
            <motion.li
              key={pub.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="py-7 grid sm:grid-cols-[48px_1fr] gap-2 sm:gap-6"
            >
              <span className="font-serif text-lg text-muted-foreground">[{index + 1}]</span>
              <div>
                <h3 className="font-serif text-xl font-medium tracking-tight text-foreground leading-snug">
                  {pub.title}
                </h3>
                <p className="mt-2 text-[15px] text-muted-foreground">{renderAuthors(pub.authors)}</p>
                <p className="mt-1 text-[15px] italic text-muted-foreground">
                  {pub.venue}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      pub.status === 'Published'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-secondary text-muted-foreground border border-border'
                    }`}
                  >
                    {pub.status}
                  </span>
                  {pub.links?.map((link) => {
                    const external = link.href.startsWith('http');
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4"
                      >
                        {link.label}
                        {external && <ExternalLink className="w-3.5 h-3.5" />}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
            href="https://scholar.google.com/citations?user=DjPTlqsAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4"
          >
            Google Scholar
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
