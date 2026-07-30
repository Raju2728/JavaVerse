import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { copyToClipboard } from '../../utils/helpers';
import { Check, Copy, Play, Code } from 'lucide-react';

export default function CodeBlock({ code, language = 'java', title, onRun }) {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = async () => {
    await copyToClipboard(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenPlayground = () => {
    if (onRun) {
      onRun(code);
    } else {
      sessionStorage.setItem('javaverse_custom_code', code);
      navigate('/playground');
    }
  };

  return (
    <div className="my-4 rounded-2xl overflow-hidden border border-slate-700/60 bg-slate-950 shadow-2xl">
      {/* Code Header */}
      <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
          </div>
          <span className="text-xs font-mono font-semibold text-slate-400 ml-2">
            {title || 'JavaSource.java'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleOpenPlayground}
            className="flex items-center gap-1 px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Try Code</span>
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-slate-200 bg-slate-950/80">
        <pre className="!bg-transparent !p-0 !border-none">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
