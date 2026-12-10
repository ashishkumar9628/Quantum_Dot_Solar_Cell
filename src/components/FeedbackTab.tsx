import React, { useState } from 'react';
import { CheckCircle2, MessageSquareHeart, Star } from 'lucide-react';

interface StarRatingProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ label, value, onChange }) => {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3">
      <span className="text-sm font-medium text-slate-800">{label}</span>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const active = (hover || value) >= star;
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              aria-label={`Rate ${star} stars for ${label}`}
              className="p-0.5 transition-transform hover:scale-110"
            >
              <Star
                className={`h-5 w-5 ${
                  active ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                }`}
              />
            </button>
          );
        })}
        <span className="ml-2 w-10 text-right font-mono text-xs font-semibold text-slate-600">
          {value}/5
        </span>
      </div>
    </div>
  );
};

export const FeedbackTab: React.FC = () => {
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [uiRating, setUiRating] = useState(5);
  const [vizRating, setVizRating] = useState(5);
  const [easeRating, setEaseRating] = useState(5);
  const [comments, setComments] = useState('');
  const [receipt, setReceipt] = useState<{
    id: string;
    submittedAt: string;
    name: string;
    roll: string;
    avgRating: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const avg = ((uiRating + vizRating + easeRating) / 3).toFixed(1);
    setReceipt({
      id: `VL-QDSC-${Math.floor(100000 + Math.random() * 900000)}`,
      submittedAt: new Date().toLocaleString(),
      name: studentName.trim() || 'Anonymous Learner',
      roll: rollNumber.trim() || 'N/A',
      avgRating: avg,
    });
  };

  const handleNewFeedback = () => {
    setStudentName('');
    setRollNumber('');
    setComments('');
    setUiRating(5);
    setVizRating(5);
    setEaseRating(5);
    setReceipt(null);
  };

  return (
    <div className="max-w-3xl">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2.5 text-[#1e6b8c] mb-2">
          <MessageSquareHeart className="h-5 w-5" />
          <h2 className="text-lg font-bold text-slate-900">Virtual Labs Student Feedback</h2>
        </div>
        <p className="text-sm text-slate-600 mb-6">
          Help us improve the <strong>Characterization of Quantum Dot Solar Cell</strong> virtual laboratory by
          sharing your experience.
        </p>

        {receipt ? (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-emerald-600" />
              <div>
                <h3 className="text-base font-bold text-emerald-950">
                  Feedback Submitted Successfully!
                </h3>
                <p className="text-xs text-emerald-800">
                  Thank you for evaluating this Virtual Labs experiment module.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg border border-emerald-200 bg-white p-4 text-xs">
              <div>
                <span className="text-slate-500">Confirmation Receipt ID:</span>
                <div className="font-mono font-bold text-slate-900 mt-0.5">{receipt.id}</div>
              </div>
              <div>
                <span className="text-slate-500">Timestamp:</span>
                <div className="font-medium text-slate-900 mt-0.5">{receipt.submittedAt}</div>
              </div>
              <div>
                <span className="text-slate-500">Student Name:</span>
                <div className="font-medium text-slate-900 mt-0.5">{receipt.name}</div>
              </div>
              <div>
                <span className="text-slate-500">Roll Number / ID:</span>
                <div className="font-medium text-slate-900 mt-0.5">{receipt.roll}</div>
              </div>
              <div>
                <span className="text-slate-500">Overall Average Rating:</span>
                <div className="font-mono font-bold text-amber-600 mt-0.5">{receipt.avgRating} / 5.0</div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNewFeedback}
              className="rounded-lg bg-[#1e6b8c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16526b]"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Student Name (Optional)
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1e6b8c] focus:outline-none focus:ring-1 focus:ring-[#1e6b8c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Roll Number / Registration ID (Optional)
                </label>
                <input
                  type="text"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="e.g., 24PHY1042"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1e6b8c] focus:outline-none focus:ring-1 focus:ring-[#1e6b8c]"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <StarRating label="UI Clarity & Layout" value={uiRating} onChange={setUiRating} />
              <StarRating
                label="3D Visualization & Carrier Animation"
                value={vizRating}
                onChange={setVizRating}
              />
              <StarRating
                label="Ease of Use & Experiment Workflow"
                value={easeRating}
                onChange={setEaseRating}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Comments / Suggestions
              </label>
              <textarea
                rows={4}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Share what worked well or what could be improved in the 3D QDSC simulation..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1e6b8c] focus:outline-none focus:ring-1 focus:ring-[#1e6b8c]"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-[#f26522] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d95316]"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
