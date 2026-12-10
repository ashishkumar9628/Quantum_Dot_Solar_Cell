import React from 'react';
import { ArrowRight, CheckCircle2, Layers, Target } from 'lucide-react';
import { LabTabId } from './PortalLayout';

interface AimTabProps {
  onNavigate: (tab: LabTabId) => void;
}

export const AimTab: React.FC<AimTabProps> = ({ onNavigate }) => {
  const objectives = [
    'Assemble and select each 3D component of the QDSC characterization setup (Solar Simulator, 5-Layer QDSC stack, Connecting Wires, Load Bulb/SMU, and EQE Sensor).',
    'Observe how quantum dot diameter (2.5–6.5 nm) shifts the effective band gap (Eg) and optical absorption edge (λ).',
    'Visualize photon absorption, exciton dissociation, electron drift to the ITO top contact, hole drift to the metal back contact, and external current flow through the load bulb.',
    'Plot dark and illuminated J–V, P–V, and EQE(λ) curves and compute Jsc, Voc, FF, and power conversion efficiency (η).',
    'Record multiple experimental trials across QD sizes and print the complete laboratory report with observation readings.',
  ];

  return (
    <div className="max-w-4xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 text-[#1e6b8c] mb-3">
          <Target className="h-5 w-5" />
          <h2 className="text-lg font-bold text-slate-900">Aim of the Experiment</h2>
        </div>
        <p className="text-[15px] leading-relaxed text-slate-700">
          To characterize a <strong>5-layer Quantum Dot Solar Cell (QDSC)</strong> in a 3D virtual environment by
          analyzing quantum-confinement band gap tuning, charge carrier transport (<em>e</em><sup>&minus;</sup> and{' '}
          <em>h</em><sup>+</sup>), dark and illuminated <em>J&ndash;V</em> characteristics, and photovoltaic performance
          parameters (<em>J<sub>sc</sub></em>, <em>V<sub>oc</sub></em>, <em>FF</em>, and <em>&eta;</em>).
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 text-[#f26522] mb-4">
          <Layers className="h-5 w-5" />
          <h3 className="text-base font-bold text-slate-900">Learning Objectives</h3>
        </div>
        <ul className="space-y-3">
          {objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('theory')}
          className="inline-flex items-center gap-2 rounded-lg border border-[#1e6b8c] bg-white px-4 py-2 text-sm font-semibold text-[#1e6b8c] transition hover:bg-teal-50"
        >
          Read Theory
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('simulation')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1e6b8c] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#16526b]"
        >
          Launch 3D Simulation
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
