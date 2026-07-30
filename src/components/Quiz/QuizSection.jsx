import { useState } from 'react';
import { HelpCircle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

export default function QuizSection({ quiz, topicTitle, onSaveScore }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!quiz || quiz.length === 0) return null;

  const handleSelect = (qIdx, oIdx) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: oIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) score++;
    });
    return score;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const score = calculateScore();
    if (onSaveScore) onSaveScore(score, quiz.length);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="my-8 p-6 rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Topic Quiz & MCQs</h3>
            <p className="text-xs text-slate-400">Test your understanding with instant feedback</p>
          </div>
        </div>

        {submitted && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retake Quiz</span>
          </button>
        )}
      </div>

      <div className="space-y-6">
        {quiz.map((q, qIdx) => {
          const userAns = selectedAnswers[qIdx];
          const isCorrect = userAns === q.correct;

          return (
            <div key={qIdx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <h4 className="text-sm font-semibold text-white mb-3">
                {qIdx + 1}. {q.question}
              </h4>

              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700';

                  if (submitted) {
                    if (oIdx === q.correct) {
                      btnStyle = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-semibold';
                    } else if (userAns === oIdx && !isCorrect) {
                      btnStyle = 'bg-red-500/20 border-red-500/50 text-red-300';
                    }
                  } else if (userAns === oIdx) {
                    btnStyle = 'bg-blue-600/30 border-blue-500 text-white font-semibold';
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelect(qIdx, oIdx)}
                      className={`w-full p-3 rounded-lg border text-xs text-left transition flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {submitted && oIdx === q.correct && (
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                      )}
                      {submitted && userAns === oIdx && !isCorrect && (
                        <XCircle className="w-4 h-4 text-red-400 shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                  <span className="font-bold text-sky-400">Explanation: </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={Object.keys(selectedAnswers).length < quiz.length}
          className="mt-6 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-sm transition shadow-lg shadow-blue-600/30"
        >
          Submit Quiz Answers
        </button>
      ) : (
        <div className="mt-6 p-4 rounded-xl bg-slate-950 border border-emerald-500/40 text-center space-y-1">
          <h4 className="text-base font-bold text-emerald-400">
            Score: {calculateScore()} / {quiz.length}
          </h4>
          <p className="text-xs text-slate-400">
            {calculateScore() === quiz.length
              ? '🎉 Outstanding! Perfect score!'
              : 'Good attempt! Review the explanations to master the concept.'}
          </p>
        </div>
      )}
    </div>
  );
}
