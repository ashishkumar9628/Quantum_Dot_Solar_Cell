import React, { useRef, useState } from 'react';
import { LabTabId, PortalLayout } from './components/PortalLayout';
import { AimTab } from './components/AimTab';
import { TheoryTab } from './components/TheoryTab';
import { QuizTab } from './components/QuizTab';
import { ProcedureTab } from './components/ProcedureTab';
import { SimulationTab } from './components/SimulationTab';
import { ReferencesTab } from './components/ReferencesTab';
import { FeedbackTab } from './components/FeedbackTab';
import { ApparatusId, POSTTEST_QUESTIONS, PRETEST_QUESTIONS } from './data/labContent';
import { ObservationRun, QDMaterialId } from './utils/qdscPhysics';

export function App() {
  const [activeTab, setActiveTab] = useState<LabTabId>('simulation');

  // Lifted Simulation State so switching tabs preserves placed apparatus, sliders & readings
  // Starts empty so user can assemble by clicking or dragging components onto the 3D stage
  const [placedObjects, setPlacedObjects] = useState<Set<ApparatusId>>(new Set());
  const [selectedObjects, setSelectedObjects] = useState<Set<ApparatusId>>(new Set());
  const [material, setMaterial] = useState<QDMaterialId>('PbS');
  const [qdDiameterNm, setQdDiameterNm] = useState<number>(4.2);
  const [irradianceWm2, setIrradianceWm2] = useState<number>(0);
  const [loadResistanceOhmCm2, setLoadResistanceOhmCm2] = useState<number>(25);
  const [appliedBiasV, setAppliedBiasV] = useState<number>(0.0);
  const [observations, setObservations] = useState<ObservationRun[]>([]);
  const nextRunIdRef = useRef<number>(1);

  return (
    <PortalLayout activeTab={activeTab} onSelectTab={setActiveTab}>
      {activeTab === 'aim' && <AimTab onNavigate={setActiveTab} />}
      {activeTab === 'theory' && <TheoryTab />}
      {activeTab === 'pretest' && (
        <QuizTab
          title="Pretest — Quantum Confinement & QDSC Fundamentals"
          subtitle="Evaluate your conceptual readiness before running the 3D Quantum Dot Solar Cell simulation (10 Questions)."
          questions={PRETEST_QUESTIONS}
          resetLabel="Reset Pretest"
        />
      )}
      {activeTab === 'procedure' && <ProcedureTab onNavigate={setActiveTab} />}
      {activeTab === 'simulation' && (
        <SimulationTab
          placedObjects={placedObjects}
          setPlacedObjects={setPlacedObjects}
          selectedObjects={selectedObjects}
          setSelectedObjects={setSelectedObjects}
          material={material}
          setMaterial={setMaterial}
          qdDiameterNm={qdDiameterNm}
          setQdDiameterNm={setQdDiameterNm}
          irradianceWm2={irradianceWm2}
          setIrradianceWm2={setIrradianceWm2}
          loadResistanceOhmCm2={loadResistanceOhmCm2}
          setLoadResistanceOhmCm2={setLoadResistanceOhmCm2}
          appliedBiasV={appliedBiasV}
          setAppliedBiasV={setAppliedBiasV}
          observations={observations}
          setObservations={setObservations}
          nextRunIdRef={nextRunIdRef}
        />
      )}
      {activeTab === 'posttest' && (
        <QuizTab
          title="Posttest — Quantitative J–V & EQE Analysis"
          subtitle="Test your analytical understanding of Fill Factor, Efficiency, Band-Gap Tuning, and EQE spectra (10 Questions)."
          questions={POSTTEST_QUESTIONS}
          resetLabel="Reset Posttest"
        />
      )}
      {activeTab === 'references' && <ReferencesTab />}
      {activeTab === 'feedback' && <FeedbackTab />}
    </PortalLayout>
  );
}

export default App;
