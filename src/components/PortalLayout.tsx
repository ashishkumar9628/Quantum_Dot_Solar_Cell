import React, { useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';

export type LabTabId =
  | 'aim'
  | 'theory'
  | 'pretest'
  | 'procedure'
  | 'simulation'
  | 'posttest'
  | 'references'
  | 'feedback';

export const LAB_TABS: { id: LabTabId; label: string }[] = [
  { id: 'aim', label: 'Aim' },
  { id: 'theory', label: 'Theory' },
  { id: 'pretest', label: 'Pretest' },
  { id: 'procedure', label: 'Procedure' },
  { id: 'simulation', label: 'Simulation' },
  { id: 'posttest', label: 'Posttest' },
  { id: 'references', label: 'References' },
  { id: 'feedback', label: 'Feedback' },
];

interface PortalLayoutProps {
  activeTab: LabTabId;
  onSelectTab: (tab: LabTabId) => void;
  children: React.ReactNode;
}

export const PortalLayout: React.FC<PortalLayoutProps> = ({
  activeTab,
  onSelectTab,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Top Virtual Labs Header */}
      <header className="no-print sticky top-0 z-30 bg-white">
        <div className="flex h-16 items-center border-b border-slate-200 px-3 sm:px-6">
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle Navigation Sidebar"
            className="mr-4 flex h-10 w-10 items-center justify-center rounded-md border border-transparent text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            {sidebarOpen ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
          </button>

          <div className="h-10 w-px bg-slate-200 mr-4 hidden sm:block" />

          {/* Virtual Labs Brand Logo matching Reference Image 1 */}
          <div className="flex items-center gap-3 select-none">
            <svg
              viewBox="0 0 64 52"
              className="h-11 w-12 shrink-0"
              aria-hidden="true"
            >
              {/* Laptop screen */}
              <rect
                x="14"
                y="12"
                width="34"
                height="24"
                rx="3"
                fill="none"
                stroke="#3898c5"
                strokeWidth="2.5"
              />
              {/* Laptop base */}
              <path
                d="M10 38 H52 L48 43 H14 Z"
                fill="#88c440"
              />
              {/* Flask overlapping */}
              <path
                d="M21 6 H29 V14 L36 28 C37 30 35.5 32 33 32 H17 C14.5 32 13 30 14 28 L21 14 Z"
                fill="#88c440"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              {/* Gear inside flask */}
              <circle cx="25" cy="24" r="3.6" fill="#ffffff" />
              <circle cx="25" cy="24" r="1.5" fill="#88c440" />
            </svg>

            <div className="leading-tight">
              <div className="flex items-baseline gap-1 text-[22px] font-semibold tracking-tight">
                <span className="text-[#267ba3]">Virtual</span>
                <span className="text-[#82bc3f] font-light">Labs</span>
              </div>
              <div className="border-t border-slate-300 pt-0.5 text-[9.5px] font-medium tracking-wide text-slate-500">
                An MoE Govt of India Initiative
              </div>
            </div>
          </div>

          <div className="ml-auto hidden md:flex items-center gap-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 font-medium text-[#1e6b8c] border border-teal-200/70">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Interactive 3D Virtual Lab
            </span>
          </div>
        </div>

        {/* Signature Orange Horizontal Accent Bar */}
        <div className="h-[4px] w-full bg-[#f26522]" />
      </header>

      {/* Breadcrumb & Experiment Title Header */}
      <div className="no-print border-b border-slate-100 bg-white px-4 pt-4 pb-3 sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm text-[#2a7f9d]"
        >
          <span className="hover:underline cursor-pointer">Physical Sciences</span>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <span className="hover:underline cursor-pointer">Nanoscale &amp; Solar Physics</span>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <span className="font-medium text-[#1e6b8c]">Experiments</span>
        </nav>

        <div className="mt-3 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Experiment Module &bull; {LAB_TABS.find((t) => t.id === activeTab)?.label}
          </div>
          <h1 className="text-xl sm:text-2xl md:text-[26px] font-normal tracking-tight text-[#2a7f9d] sm:text-right">
            Characterization of Quantum Dot Solar Cell
          </h1>
        </div>
      </div>

      {/* Main Content Layout: Left 8-Tab Sidebar + Content Pane */}
      <div className="mx-auto flex max-w-[1600px] flex-col md:flex-row">
        {/* Left Navigation Sidebar */}
        {sidebarOpen && (
          <aside className="no-print w-full shrink-0 border-b border-slate-200 bg-white md:w-52 md:border-b-0 md:border-r md:min-h-[calc(100vh-11rem)]">
            <nav aria-label="Experiment Sections" className="flex md:flex-col overflow-x-auto py-2 md:py-4">
              {LAB_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className={`relative whitespace-nowrap px-5 py-2.5 text-left text-[15px] transition-colors ${
                      isActive
                        ? 'font-semibold text-[#f26522] bg-orange-50/60'
                        : 'font-normal text-[#1e4b7a] hover:bg-slate-50 hover:text-[#f26522]'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 hidden w-1 rounded-r bg-[#f26522] md:block" />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Active Tab Main Workspace */}
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-8 sm:py-6">
          {children}
        </main>
      </div>
    </div>
  );
};
