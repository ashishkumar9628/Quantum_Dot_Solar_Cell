import React from 'react';
import { ArrowRight, ClipboardList } from 'lucide-react';
import { PROCEDURE_STEPS } from '../data/labContent';
import { LabTabId } from './PortalLayout';

interface ProcedureTabProps {
  onNavigate: (tab: LabTabId) => void;
}

export const ProcedureTab: React.FC<ProcedureTabProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 text-[#1e6b8c] mb-2">
          <ClipboardList className="h-5 w-5" />
          <h2 className="text-lg font-bold text-slate-900">
            Step-by-Step Experimental Procedure
          </h2>
        </div>
        <p className="text-sm text-slate-600 mb-6">
          Follow the 7 sequential steps below inside the 3D Virtual Lab Simulation to assemble the apparatus,
          verify dark and illuminated J&ndash;V behavior, observe quantum-confinement blue-shifts, and print your
          experimental report.
        </p>

        <ol className="space-y-4">
          {PROCEDURE_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition hover:border-slate-300"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1e6b8c] text-sm font-bold text-white shadow-sm">
                {item.step}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate('simulation')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#f26522] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d95316]"
        >
          Proceed to 3D Simulation
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
