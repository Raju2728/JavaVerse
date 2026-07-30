import { useState } from 'react';
import { Play, RotateCcw, ChevronRight } from 'lucide-react';

export default function DryRunVisualizer({ dryRun }) {
  const [currentStep, setCurrentStep] = useState(0);

  if (!dryRun || dryRun.length === 0) return null;

  const step = dryRun[currentStep];

  return (
    <div className="my-6 p-5 rounded-2xl border border-purple-500/30 bg-slate-900/80 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400 font-bold text-xs">
            🐛 STEP-BY-STEP
          </span>
          <h3 className="text-sm font-bold text-white">Interactive Dry Run</h3>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            onClick={() => setCurrentStep(0)}
            className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <span className="text-slate-400">
            Step {currentStep + 1} of {dryRun.length}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Step Action Box */}
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
          <span className="text-purple-400 font-bold block mb-1">Action / Instruction:</span>
          <p className="text-slate-200 font-mono">{step.action}</p>
        </div>

        {/* State Trackers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {/* Variables State */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-400 font-semibold block mb-2">Variables in Memory:</span>
            {Object.keys(step.variables || {}).length === 0 ? (
              <span className="text-slate-500 italic">No variables allocated</span>
            ) : (
              <div className="space-y-1 font-mono">
                {Object.entries(step.variables).map(([k, v]) => (
                  <div key={k} className="flex justify-between px-2 py-1 rounded bg-slate-900 text-emerald-400">
                    <span>{k}:</span>
                    <span>{String(v)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Console Output */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-slate-400 font-semibold block mb-2">Console Output:</span>
            <div className="font-mono p-2 rounded bg-black text-sky-400 min-h-[42px]">
              {step.output || <span className="text-slate-600 italic">No output yet</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Control Step Button */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => setCurrentStep(prev => (prev + 1) % dryRun.length)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/30 transition"
        >
          <span>Next Execution Step</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
