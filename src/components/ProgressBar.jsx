import { motion } from 'framer-motion';

export default function ProgressBar({ progress = 0, height = 'h-3', showLabel = false, color = 'var(--primary)' }) {
  const percentage = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-1 text-xs font-semibold text-slate-300">
          <span>Progress</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-800 rounded-full overflow-hidden ${height} border border-slate-700/50 p-0.5`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-400 shadow-glow"
        />
      </div>
    </div>
  );
}
