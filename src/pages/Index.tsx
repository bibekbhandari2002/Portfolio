import { Navigation } from '@/components/Navigation';
import { AboutSection } from '@/components/AboutSection';
import { ResearchSection } from '@/components/ResearchSection';
import { PublicationsSection } from '@/components/PublicationsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { WritingSection } from '@/components/WritingSection';
import { AchievementsSection } from '@/components/AchievementsSection';
import { ContactSection } from '@/components/ContactSection';

const Index = () => {
  return (
    <>
      <Navigation />

      <main>
        <AboutSection />
        <ResearchSection />
        <PublicationsSection />
        <ProjectsSection />
        <WritingSection />
        <AchievementsSection />
        <ContactSection />
      </main>
    </>
  );
};

export default Index;
