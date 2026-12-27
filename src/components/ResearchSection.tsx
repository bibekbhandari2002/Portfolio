import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const researchData = [
  {
    title: "Dynamic Intervention for Misinformation Mitigation",
    affiliation: "TULIP Lab, Deakin University, Australia (remote)",
    supervisor: "Prof. Gang Li",
    team: "Working with Xiaojuan Cheng, PhD candidate, Deakin Cyber Research and Innovation Centre",
    description: `Misinformation is one of the main ways online information systems lose people's trust. Corrections usually arrive late, and the effort available to fight it is limited. I'm studying how that effort should be spent over time, using optimal control on models of how misinformation spreads through social networks. It's the same question behind the rest of my work, asked at the level of a whole system: how do you keep it reliable while someone is pushing false information into it?`,
    year: "2026–Present",
    status: "IN PROGRESS",
    outcome: "Ongoing"
  },

  {
    title: "Backdoor Persistence in Continual Learning (GRAFT)",
    affiliation: "TULIP Lab, Deakin University, Australia (remote)",
    supervisor: "Prof. Gang Li",
    description: `A backdoor planted in a continual-learning model usually weakens as the model keeps learning new tasks. I looked at why this happens, and found that both drift in the parameters and drift in the intermediate representations of triggered inputs play a role.
GRAFT pairs Orthogonal LoRA (O-LoRA), which keeps the backdoor in its own parameter subspace, with Trigger-Aware CKA Anchoring (TACA), which holds the representation geometry of triggered inputs in place. We tested it on SplitMNIST, PermutedMNIST and SplitCIFAR-10 with CNN-5 and ResNet-18, across six continual-learning methods (SI, EWC, LwF, DGR, A-GEM, O-LoRA). Attack success rate improved by up to 27.3 percentage points, and CKA analysis and ablations show where the gains come from.`,
    year: "Nov 2025–2026",
    status: "COMPLETED",
    outcome: "Manuscript in preparation"
  },

  {
    title: "Trust-Aware and Privacy-Preserving Federated Learning (TAP-FL)",
    affiliation: "SRM University AP (onsite)",
    supervisor: "Dr. Banee Bandana Das",
    description: `Federated learning for financial risk assessment has to cope with three problems at once: non-IID client data, clients that send poisoned updates, and privacy requirements. TAP-FL handles this by weighting clients according to how much the server trusts them and adding differential privacy to the updates.
I compared it against existing robust aggregation methods under different client distributions and poisoning attacks, and used SHAP to check how privacy noise and adversarial updates changed the model's explanations. Under a sign-flip attack, attack success dropped from 0.742 to 0.249. In the cross-domain credit-risk setting, AUC went from 0.92 to 0.94 with F1 unchanged at 0.65.`,
    year: "Jan 2026–Jun 2026",
    status: "COMPLETED",
    outcome: "Published at IEEE IAICT 2026",
    link: "https://ieeexplore.ieee.org/document/11620953/"
  },

  {
    title: "Zero-Trust Security for Agentic AI (Trusted Boundary Protocol)",
    affiliation: "SRM University AP (onsite)",
    supervisor: "Dr. Anusha Nalajala",
    description: `When AI agents from different organizations talk to each other, there is very little stopping one from spoofing another's identity, tampering with messages, or hijacking the orchestration. This project set out to close those gaps.
TBP is a layered zero-trust architecture built on mTLS/X.509 identity, ES256 message signing, policy enforcement, cognitive filtering, tool mediation and tamper-evident provenance. I implemented it as a 10-step Trust Gateway with a 29-field signed message schema, replay protection, tool and SSRF defenses, orchestration guardrails and SHA-256 provenance logs. It blocked all 14 attack variants in our evaluation suite.`,
    year: "Jun 2025–Dec 2025",
    status: "COMPLETED",
    outcome: "Accepted at AICCoNS 2026 (AIP Conference Proceedings)"
  }
];

export const ResearchSection = () => {
  return (
    <section id="research" className="py-20 sm:py-28 bg-secondary border-y border-border">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Research"
          title="Research experience"
          description="Work with research groups at Deakin University and SRM University AP."
        />

        <div className="space-y-6">
          {researchData.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="surface surface-hover p-6 sm:p-8 grid md:grid-cols-[180px_1fr] gap-4 md:gap-10"
            >
              {/* Meta */}
              <div className="text-sm">
                <p className="font-medium text-foreground">{item.year}</p>
                <p className="mt-1 text-muted-foreground">{item.affiliation}</p>
                <span
                  className={`inline-block mt-3 px-2.5 py-1 rounded-full text-xs font-medium ${
                    item.status === 'IN PROGRESS'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-secondary text-muted-foreground border border-border'
                  }`}
                >
                  {item.status === 'IN PROGRESS' ? 'Ongoing' : 'Completed'}
                </span>
              </div>

              {/* Body */}
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">Supervisor: {item.supervisor}</p>
                {item.team && <p className="mt-0.5 text-sm text-muted-foreground">{item.team}</p>}

                <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-foreground/80">
                  {item.description.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <div className="mt-5 text-sm">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4"
                    >
                      {item.outcome}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">{item.outcome}</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
