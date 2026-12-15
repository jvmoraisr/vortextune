import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { AuthoritySection } from './components/AuthoritySection';
import { GamesAndNotebookSection } from './components/GamesAndNotebookSection';
import { PlansSection } from './components/PlansSection';
import { CompetitorMatrixSection } from './components/CompetitorMatrixSection';
import { ProcessSection } from './components/ProcessSection';
import { SocialSection } from './components/SocialSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { DiagnosisModal } from './components/DiagnosisModal';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetPlan, setPresetPlan] = useState<string | undefined>(undefined);
  const [presetMachine, setPresetMachine] = useState<string | undefined>(undefined);

  const handleOpenDiagnosis = (plan?: string, machine?: string) => {
    setPresetPlan(plan);
    setPresetMachine(machine);
    setModalOpen(true);
  };

  return (
    <>
      <Navbar onOpenDiagnosis={handleOpenDiagnosis} />
      <main>
        <HeroSection onOpenDiagnosis={handleOpenDiagnosis} />
        <ProblemSection />
        <AuthoritySection />
        <GamesAndNotebookSection onOpenDiagnosis={handleOpenDiagnosis} />
        <PlansSection onOpenDiagnosis={handleOpenDiagnosis} />
        <CompetitorMatrixSection />
        <ProcessSection />
        <SocialSection onOpenDiagnosis={handleOpenDiagnosis} />
        <FaqSection />
      </main>
      <FooterSection onOpenDiagnosis={handleOpenDiagnosis} />

      <DiagnosisModal
        open={modalOpen}
        presetPlan={presetPlan}
        presetMachine={presetMachine}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

export default App;
