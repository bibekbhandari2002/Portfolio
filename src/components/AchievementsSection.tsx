import { motion } from 'framer-motion';
import { Medal, Trophy, Star } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const achievements = [
  {
    title: "Rank Medalist",
    organization: "SRM University AP",
    period: "2026",
    description: "Awarded a rank medal for academic performance in the B.Tech Computer Science and Engineering program.",
    icon: Medal
  },
  {
    title: "Top 1% Merit Scholar",
    organization: "SRM University AP",
    period: "2022–2026",
    description: "Full tuition fee waiver for ranking in the top 1% of more than 1,500 Computer Science students.",
    icon: Trophy
  },
  {
    title: "Stantec Equity and Diversity Scholarship",
    organization: "Stantec Inc., Canada",
    period: "June 2024",
    description: "One of 46 students selected worldwide for this $1,250 scholarship, given for academic achievement and leadership in STEAM.",
    icon: Star
  }
];

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-20 sm:py-28 bg-secondary border-y border-border">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="Honors" title="Scholarships and awards" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="surface p-6 sm:p-7 flex gap-5"
            >
              <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <achievement.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">{achievement.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {achievement.organization} · {achievement.period}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-foreground/75">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
