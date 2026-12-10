import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { REFERENCES_LIST } from '../data/labContent';

export const ReferencesTab: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 text-[#1e6b8c] mb-4">
          <BookOpen className="h-5 w-5" />
          <h2 className="text-lg font-bold text-slate-900">
            Academic References &amp; Further Reading
          </h2>
        </div>

        <div className="space-y-6">
          {REFERENCES_LIST.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#f26522] border-b border-slate-200 pb-1.5 mb-3">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((ref, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 text-sm"
                  >
                    <p className="font-medium text-slate-900 leading-relaxed">{ref.citation}</p>
                    <p className="mt-1 text-xs text-slate-600">{ref.note}</p>
                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e6b8c] hover:text-[#15526d] hover:underline break-all"
                      >
                        <span>{ref.linkLabel || ref.url}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <p className="mt-2 text-xs italic text-slate-400">
                        Print / Library reference (free online link not available)
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
