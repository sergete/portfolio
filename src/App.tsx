import { useState } from "react";
import { ConsoleShell } from "@/components/console/ConsoleShell";
import type { SectionId } from "@/components/console/cartridges";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { Languages } from "@/components/sections/Languages";
import { Contact } from "@/components/sections/Contact";

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [tvMode, setTvMode] = useState(false);

  return (
    <ConsoleShell
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      tvMode={tvMode}
      onToggleTvMode={() => setTvMode((prev) => !prev)}
    >
      {activeSection === "home" && <Hero />}
      {activeSection === "experience" && <Experience tvMode={tvMode} />}
      {activeSection === "skills" && <Skills />}
      {activeSection === "academy" && (
        <div className="space-y-8">
          <Education />
          <Certifications />
        </div>
      )}
      {activeSection === "languages" && <Languages />}
      {activeSection === "contact" && <Contact />}
    </ConsoleShell>
  );
}

export default App;
