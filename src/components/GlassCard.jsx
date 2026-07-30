import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hoverEffect = true, onClick }) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -4, boxShadow: '0 12px 30px rgba(37, 99, 235, 0.2)' } : {}}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`glass p-6 rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  );
}
