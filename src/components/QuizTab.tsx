import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { QuizQuestion } from '../data/labContent';

interface QuizTabProps {
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  resetLabel: string;
}

export const QuizTab: React.FC<QuizTabProps> = ({ title, subtitle, questions, resetLabel }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<number, boolean>>({});
  const [submittedAll, setSubmittedAll] = useState(false);

  const handleSelectOption = (qId: number, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    // Instant checking enabled when user clicks option or presses Check Answer
  };

  const handleCheckSingle = (qId: number) => {
    if (selectedAnswers[qId] === undefined) return;
    setCheckedQuestions((prev) => ({ ...prev, [qId]: true }));
  };

  const handleSubmitAll = () => {
    const allChecked: Record<number, boolean> = {};
    questions.forEach((q) => {
      allChecked[q.id] = true;
    });
    setCheckedQuestions(allChecked);
    setSubmittedAll(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCheckedQuestions({});
    setSubmittedAll(false);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.reduce((acc, q) => {
    const isChecked = submittedAll || checkedQuestions[q.id];
    if (isChecked && selectedAnswers[q.id] === q.correctIndex) {
      return acc + 1;
    }
    return acc;
  }, 0);

  return (
    <div className="max-w-4xl space-y-5">
      {/* Header & Score Counter */}
      <div className="sticky top-[68px] z-20 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#1e6b8c]/30 bg-teal-50 px-3.5 py-1.5">
            <Award className="h-4 w-4 text-[#1e6b8c]" />
            <span className="text-xs font-semibold text-slate-700">
              Score:{' '}
              <strong className="font-mono text-sm text-[#1e6b8c]">
                {correctCount} / {questions.length}
              </strong>
            </span>
          </div>

          <button
            type="button"
            onClick={handleSubmitAll}
            className="rounded-lg bg-[#1e6b8c] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#16526b]"
          >
            Check All Answers ({answeredCount}/{questions.length})
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {resetLabel}
          </button>
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const chosen = selectedAnswers[q.id];
          const isChecked = submittedAll || checkedQuestions[q.id];
          const isCorrect = chosen === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1e6b8c]/10 text-xs font-bold text-[#1e6b8c]">
                    {qIdx + 1}
                  </span>
                  {q.question}
                </p>

                {!isChecked && chosen !== undefined && (
                  <button
                    type="button"
                    onClick={() => handleCheckSingle(q.id)}
                    className="shrink-0 rounded-md border border-[#1e6b8c] px-2.5 py-1 text-xs font-semibold text-[#1e6b8c] hover:bg-teal-50"
                  >
                    Check Answer
                  </button>
                )}
              </div>

              <div className="space-y-2 pl-1">
                {q.options.map((opt, optIdx) => {
                  const isSelected = chosen === optIdx;
                  const isRightOption = optIdx === q.correctIndex;

                  let styleClass =
                    'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700';

                  if (isChecked) {
                    if (isRightOption) {
                      styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isSelected && !isRightOption) {
                      styleClass = 'border-red-400 bg-red-50 text-red-900';
                    } else {
                      styleClass = 'border-slate-200 bg-slate-50/50 text-slate-500';
                    }
                  } else if (isSelected) {
                    styleClass = 'border-[#1e6b8c] bg-sky-50/70 text-slate-900 font-medium';
                  }

                  return (
                    <label
                      key={optIdx}
                      className={`flex items-start gap-3 rounded-lg border p-3 text-xs sm:text-sm cursor-pointer transition ${styleClass}`}
                    >
                      <input
                        type="radio"
                        name={`quiz-q-${q.id}`}
                        checked={isSelected}
                        onChange={() => handleSelectOption(q.id, optIdx)}
                        className="mt-0.5 h-4 w-4 accent-[#1e6b8c]"
                      />
                      <span className="flex-1">{opt}</span>
                      {isChecked && isRightOption && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      )}
                      {isChecked && isSelected && !isRightOption && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
                      )}
                    </label>
                  );
                })}
              </div>

              {isChecked && (
                <div
                  className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                      : chosen === undefined
                      ? 'border-amber-200 bg-amber-50 text-amber-900'
                      : 'border-red-200 bg-red-50/70 text-red-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-0.5">
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>
                      {chosen === undefined
                        ? `Unanswered — Correct Option: ${String.fromCharCode(65 + q.correctIndex)}`
                        : isCorrect
                        ? 'Correct!'
                        : `Incorrect — Correct Option: ${String.fromCharCode(65 + q.correctIndex)}`}
                    </span>
                  </div>
                  <p>{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
