import { useEffect, useMemo } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { MobileHeader, type NavSectionItem } from './components/MobileHeader';
import { ProfileSidebar } from './components/ProfileSidebar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SECTION_VISIBILITY,
  SKILL_GROUPS,
} from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    document.title = `${PROFILE.name} — ${PROFILE.role}`;
  }, []);

  const showProjects = SECTION_VISIBILITY.projects !== false && PROJECTS.length > 0;
  const showExperience = SECTION_VISIBILITY.experience !== false && EXPERIENCES.length > 0;
  const showSkills = SECTION_VISIBILITY.skills !== false && SKILL_GROUPS.length > 0;
  const showEducation = SECTION_VISIBILITY.education !== false && EDUCATION.length > 0;
  const showContact = SECTION_VISIBILITY.contact !== false;

  const { navItems, sectionIndexMap } = useMemo(() => {
    const items: NavSectionItem[] = [{ id: 'about', index: '01', label: 'About' }];
    const map: Record<string, string> = { about: '01' };

    const candidates = [
      { id: 'projects', label: 'Projects', enabled: showProjects },
      { id: 'experience', label: 'Experience', enabled: showExperience },
      { id: 'skills', label: 'Skills', enabled: showSkills },
      { id: 'education', label: 'Education', enabled: showEducation },
      { id: 'contact', label: 'Contact', enabled: showContact },
    ];

    for (const candidate of candidates) {
      if (!candidate.enabled) continue;
      const idx = String(items.length + 1).padStart(2, '0');
      items.push({ id: candidate.id, index: idx, label: candidate.label });
      map[candidate.id] = idx;
    }

    return { navItems: items, sectionIndexMap: map };
  }, [showProjects, showExperience, showSkills, showEducation, showContact]);

  const sectionIds = useMemo(() => navItems.map((item) => item.id), [navItems]);
  const activeSectionId = useActiveSection(sectionIds);

  return (
    <div id="top" className="min-h-screen bg-[#F7F7F5] text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100">
      <MobileHeader
        navItems={navItems}
        activeSectionId={activeSectionId}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <ProfileSidebar
            navItems={navItems}
            activeSectionId={activeSectionId}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <main className="space-y-16 sm:space-y-20 lg:col-span-8">
            <AboutSection />
            {showProjects ? <ProjectsSection sectionIndex={sectionIndexMap.projects} /> : null}
            {showExperience ? (
              <ExperienceSection sectionIndex={sectionIndexMap.experience} />
            ) : null}
            {showSkills ? <SkillsSection sectionIndex={sectionIndexMap.skills} /> : null}
            {showEducation ? <EducationSection sectionIndex={sectionIndexMap.education} /> : null}
            {showContact ? <ContactSection sectionIndex={sectionIndexMap.contact} /> : null}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
