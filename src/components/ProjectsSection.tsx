import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const projectsData = [
  {
    title: "Antaryami: Cryptographic Intent-Locking for AI Agent Actions",
    description: `If an agent is prompt-injected or compromised, it can quietly change the arguments of a tool call the user already approved. Antaryami binds sensitive tool calls to an intent the user signs, so any change to the approved parameters is rejected.
It uses ECDSA signatures, canonical hashing of arguments, one-time authorizations and an MCP gateway. I tested it with live LLM agents against parameter tampering, privilege escalation, SQL injection and path traversal. System integrity held in all 110 guarded attack trials.`,
    github: "https://github.com/abhinavbibek/ANTARYAMI",
    tags: ["Agent Security", "MCP", "ECDSA"]
  },
  {
    title: "SleeperScan: Inference-Only Backdoor Detection for LLMs",
    description: `A method for finding neural backdoors in open-weight LLMs using only inference. It needs no training data and no prior knowledge of the trigger or the target behavior.
Candidate triggers are reconstructed from model outputs through leakage analysis, TF-IDF/DBSCAN motif discovery, and attention, entropy and divergence-based scoring. I tested it on poisoned and clean model organisms, with automated verification and a suite of 216 tests.`,
    github: "https://github.com/abhinavbibek/SleeperScan-Neural-Backdoor-and-Sleeper-Agent-Detector",
    tags: ["LLM Security", "Backdoors", "Model Auditing"]
  },
  {
    title: "VersionDiff Sentinel: Malicious Update Detection for CI/CD",
    description: `A small tool that sits in a CI/CD pipeline and checks what actually changed between two versions of a software update before it ships.
It runs static diff analysis, flags suspicious modifications and writes an HTML report an analyst can review. The goal is simple: a release only goes out once the changes in it have been checked.`,
    github: "https://github.com/abhinavbibek/software-update-security-analyzer",
    tags: ["Supply Chain", "Static Analysis", "CI/CD"]
  }
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-secondary border-y border-border">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected projects"
          description="Research and security projects outside my lab work. Code for each is on GitHub."
        />

        <div className="grid md:grid-cols-3 gap-5">
          {projectsData.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group surface surface-hover p-6 flex flex-col"
            >
              <div className="flex items-center justify-between text-muted-foreground mb-5">
                <Github className="w-5 h-5" />
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>

              <h3 className="font-serif text-xl font-medium tracking-tight text-foreground leading-snug group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/75 flex-grow">
                {project.description.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-border">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-full bg-secondary text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
