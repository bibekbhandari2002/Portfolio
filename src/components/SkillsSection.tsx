import { motion } from 'framer-motion';
import { Shield, Bot, Cloud, BookOpen, Brain } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const skillCategories = [
  {
    title: "Machine Learning",
    icon: Brain,
    skills: "Python • PyTorch • Hugging Face Transformers • LoRA / O-LoRA • Continual learning • Federated learning • Differential privacy • SHAP • scikit-learn"
  },
  {
    title: "Security & Cryptography",
    icon: Shield,
    skills: "mTLS / X.509 • ECDSA / ES256 • SHA-256 provenance • Threat modeling • Wireshark • Burp Suite • Ghidra • YARA"
  },
  {
    title: "LLMs & Agents",
    icon: Bot,
    skills: "LLM agents • Model Context Protocol (MCP) • Prompt-injection testing • Backdoor detection • Tool-call authorization"
  },
  {
    title: "Systems & Cloud",
    icon: Cloud,
    skills: "C • Shell scripting • Docker • Kubernetes • AWS (IAM, GuardDuty) • Terraform • Git"
  },
  {
    title: "Frameworks & Standards",
    icon: BookOpen,
    skills: "MITRE ATT&CK • MITRE ATLAS • NIST AI RMF • OWASP LLM Top 10 • NIST SSDF"
  }
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Skills" title="Methods and tools" />

        <dl className="divide-y divide-border border-y border-border">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="py-6 grid sm:grid-cols-[240px_1fr] gap-2 sm:gap-8"
            >
              <dt className="flex items-center gap-3 font-medium text-foreground">
                <category.icon className="w-4 h-4 text-primary" />
                {category.title}
              </dt>
              <dd className="text-[15px] leading-relaxed text-muted-foreground">
                {category.skills.split(' • ').join(', ')}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
};
