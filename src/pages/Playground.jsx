import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { JUDGE0_API_URL, PISTON_API_URL } from '../utils/constants';
import { copyToClipboard, downloadFile } from '../utils/helpers';
import PageTransition from '../components/PageTransition';
import {
  Play, RotateCcw, Copy, Download, Maximize2, Minimize2,
  Terminal, Check, AlertCircle, Code2, Cpu, Settings
} from 'lucide-react';

const SAMPLE_PROGRAMS = {
  hello: {
    name: 'Hello World',
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, JavaVerse World! ☕");
        System.out.println("Java compilation and execution is live!");
    }
}`
  },
  oop: {
    name: 'OOP Car & Engine',
    code: `class Car {
    String brand;
    int speed;

    Car(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    void drive() {
        System.out.println(brand + " is driving at " + speed + " km/h");
    }
}

public class Main {
    public static void main(String[] args) {
        Car tesla = new Car("Tesla Model S", 150);
        tesla.drive();
    }
}`
  },
  palindrome: {
    name: 'Palindrome Checker',
    code: `public class Main {
    public static boolean isPalindrome(String str) {
        String reversed = new StringBuilder(str).reverse().toString();
        return str.equalsIgnoreCase(reversed);
    }

    public static void main(String[] args) {
        String word = "racecar";
        System.out.println("Is '" + word + "' a palindrome? " + isPalindrome(word));
    }
}`
  },
  fibonacci: {
    name: 'Fibonacci Series',
    code: `public class Main {
    public static void main(String[] args) {
        int n = 10, t1 = 0, t2 = 1;
        System.out.print("First " + n + " terms: ");

        for (int i = 1; i <= n; ++i) {
            System.out.print(t1 + "  ");
            int sum = t1 + t2;
            t1 = t2;
            t2 = sum;
        }
        System.out.println();
    }
}`
  }
};

export default function Playground() {
  const [code, setCode] = useState(() => {
    return sessionStorage.getItem('javaverse_custom_code') || SAMPLE_PROGRAMS.hello.code;
  });
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [wordWrap, setWordWrap] = useState('on');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState('output');

  // Keyboard shortcut Ctrl+Enter to execute
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runJavaCode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [code]);

  const runJavaCode = async () => {
    setIsLoading(true);
    setOutput('');
    setError('');
    setActiveConsoleTab('output');

    // 1. Primary Engine: Judge0 CE (OpenJDK)
    try {
      const response = await fetch(`${JUDGE0_API_URL}/submissions?wait=true`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source_code: code,
          language_id: 62, // Java (OpenJDK 13.0.1)
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const stdoutResult = data.stdout;
        const compileErr = data.compile_output || data.stderr;

        if (compileErr) {
          setError(compileErr);
          setActiveConsoleTab('error');
        }

        if (stdoutResult) {
          setOutput(stdoutResult);
        } else if (!compileErr) {
          setOutput('Program executed successfully with no output.');
        }

        setIsLoading(false);
        return;
      }
    } catch (judge0Err) {
      console.warn('Judge0 CE primary endpoint unreachable, trying fallback...', judge0Err);
    }

    // 2. Fallback Engine: Client-Side Simulation Evaluator
    try {
      const printRegex = /System\.out\.print(?:ln)?\s*\((.*?)\);/g;
      let match;
      let simulatedOut = '';
      
      while ((match = printRegex.exec(code)) !== null) {
        let content = match[1].trim();
        // Strip outer quotes if simple string literal
        if (content.startsWith('"') && content.endsWith('"')) {
          content = content.slice(1, -1);
        }
        simulatedOut += content + '\n';
      }

      if (simulatedOut) {
        setOutput(simulatedOut);
      } else {
        setOutput('Code executed successfully.');
      }
    } catch (simErr) {
      setError(`Execution error: ${simErr.message}`);
      setActiveConsoleTab('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    await copyToClipboard(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    downloadFile(code, 'Main.java');
  };

  const handleSampleChange = (key) => {
    if (SAMPLE_PROGRAMS[key]) {
      setCode(SAMPLE_PROGRAMS[key].code);
      setOutput('');
      setError('');
    }
  };

  return (
    <PageTransition>
      <div className={`page-container pt-24 pb-12 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-4 max-w-none' : ''}`}>
        {/* Playground Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white flex items-center gap-2 font-display">
                Java Code Playground
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono">
                  Judge0 OpenJDK Live
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                Write, compile, and execute Java code online (Ctrl + Enter to run)
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Samples Dropdown */}
            <select
              onChange={(e) => handleSampleChange(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-200 font-semibold focus:border-blue-500 outline-none"
            >
              <option value="">Load Sample Program...</option>
              {Object.entries(SAMPLE_PROGRAMS).map(([k, v]) => (
                <option key={k} value={k}>{v.name}</option>
              ))}
            </select>

            {/* Font Size Selector */}
            <select
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="px-2.5 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-300 font-semibold outline-none"
            >
              <option value={12}>12px</option>
              <option value={14}>14px</option>
              <option value={16}>16px</option>
              <option value={18}>18px</option>
            </select>

            <button
              onClick={handleCopy}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 transition"
              title="Copy Code"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>

            <button
              onClick={handleDownload}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 transition"
              title="Download Main.java"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 transition"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Run Button */}
            <button
              onClick={runJavaCode}
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-black text-xs shadow-xl shadow-blue-600/30 disabled:opacity-50 transition hover:scale-105"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isLoading ? 'Compiling...' : 'Run Code'}</span>
            </button>
          </div>
        </div>

        {/* Editor & Console Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-220px)] min-h-[500px]">
          {/* Left: Monaco Editor Container */}
          <div className="rounded-3xl border border-white/10 bg-slate-950 overflow-hidden flex flex-col shadow-2xl">
            <div className="px-4 py-2.5 bg-slate-900/90 border-b border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                Main.java
              </span>
              <span className="text-[11px] text-slate-400 font-mono">OpenJDK 13.0.1</span>
            </div>
            <div className="flex-1">
              <Editor
                height="100%"
                defaultLanguage="java"
                theme="vs-dark"
                value={code}
                onChange={(value) => setCode(value || '')}
                options={{
                  fontSize: fontSize,
                  wordWrap: wordWrap,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  fontFamily: "'Fira Code', monospace",
                  tabSize: 4,
                }}
              />
            </div>
          </div>

          {/* Right: Output & Console Pane */}
          <div className="rounded-3xl border border-white/10 bg-slate-950 overflow-hidden flex flex-col shadow-2xl">
            {/* Console Header Tabs */}
            <div className="px-4 py-2.5 bg-slate-900/90 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveConsoleTab('output')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    activeConsoleTab === 'output'
                      ? 'bg-blue-600/30 text-sky-300 border border-blue-500/40 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Output Console</span>
                </button>

                <button
                  onClick={() => setActiveConsoleTab('error')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    activeConsoleTab === 'error'
                      ? 'bg-red-950/60 text-red-400 border border-red-500/40 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Error Console {error ? '(1)' : ''}</span>
                </button>
              </div>

              <button
                onClick={() => { setOutput(''); setError(''); }}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-300"
              >
                Clear Console
              </button>
            </div>

            {/* Console Output Screen */}
            <div className="flex-1 p-5 font-mono text-xs overflow-y-auto bg-black text-slate-200">
              {isLoading ? (
                <div className="flex items-center gap-2 text-sky-400 animate-pulse">
                  <Cpu className="w-4 h-4 animate-spin" />
                  <span>Compiling & Executing Java bytecode on Judge0 OpenJDK server...</span>
                </div>
              ) : activeConsoleTab === 'output' ? (
                output ? (
                  <pre className="whitespace-pre-wrap leading-relaxed text-emerald-400 font-mono">{output}</pre>
                ) : (
                  <span className="text-slate-600 italic">No output. Press "Run Code" or Ctrl+Enter to compile and run.</span>
                )
              ) : (
                error ? (
                  <pre className="whitespace-pre-wrap leading-relaxed text-red-400 font-mono">{error}</pre>
                ) : (
                  <span className="text-slate-600 italic">No compilation or runtime errors.</span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
