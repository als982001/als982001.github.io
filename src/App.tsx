import styles from "./App.module.css";
import { Contact } from "./components/Contact/Contact";
import { Experience } from "./components/Experience/Experience";
import { Growth } from "./components/Growth/Growth";
import { Hero } from "./components/Hero/Hero";
import { Nav } from "./components/Nav/Nav";
import { ProjectStack } from "./components/Projects/ProjectStack";
import { Section } from "./components/Section/Section";
import { SECTION_IDS } from "./constants/sectionIds";
import { siteContent } from "./data/content";
import { findNavLabel } from "./utils/nav";

const {
  navItems,
  profile,
  experiences,
  projects,
  projectCardLabels,
  growth,
  contactLinks,
  copyright,
} = siteContent;

// 섹션 라벨은 메뉴 이름과 같은 문구를 쓴다. 메뉴에서 빠지면 빈 라벨이 되고 App 테스트가 잡는다
const { label: experienceLabel } = findNavLabel({
  items: navItems,
  targetId: SECTION_IDS.experience,
});
const { label: projectsLabel } = findNavLabel({
  items: navItems,
  targetId: SECTION_IDS.projects,
});
const { label: growthLabel } = findNavLabel({
  items: navItems,
  targetId: SECTION_IDS.growth,
});
const { label: contactLabel } = findNavLabel({
  items: navItems,
  targetId: SECTION_IDS.contact,
});

function App() {
  return (
    <>
      <Nav name={profile.name} items={navItems} />

      <main className={styles.main}>
        <Hero profile={profile} />

        <Section id={SECTION_IDS.experience} label={experienceLabel}>
          <Experience experiences={experiences} />
        </Section>

        <Section id={SECTION_IDS.projects} label={projectsLabel}>
          <ProjectStack projects={projects} labels={projectCardLabels} />
        </Section>

        <Section id={SECTION_IDS.growth} label={growthLabel}>
          <Growth items={growth} />
        </Section>

        <Section id={SECTION_IDS.contact} label={contactLabel}>
          <Contact links={contactLinks} />
        </Section>
      </main>

      <footer className={styles.footer}>
        <p>{copyright}</p>
      </footer>
    </>
  );
}

export default App;
