import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 font-mono text-sm shadow-2xl overflow-hidden">
      {/* Mac-style window controls */}
      <div className="absolute top-0 left-0 w-full px-4 py-3 bg-white dark:bg-slate-900/80 flex justify-between items-center border-b border-slate-200 dark:border-slate-800/80 backdrop-blur-sm z-10">
         <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-500/20"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-500/20"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80 border border-green-500/20"></div>
         </div>
         <button 
           onClick={handleCopy} 
           className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:text-white transition-colors"
           title="Copy code"
         >
           {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
         </button>
      </div>
      
      {/* Code content */}
      <div className="pt-10 overflow-x-auto">
        <pre className="text-slate-700 dark:text-slate-300">
          <code>
{code.split('\n').map((line, i) => {
  // Ultra-simple syntax highlighting for python keywords
  let formattedLine = line
    .replace(/^(from|import|def|if|return)/g, '<span class="text-rose-600 dark:text-rose-400">$1</span>')
    .replace(/(@[a-zA-Z.]+)/g, '<span class="text-amber-600 dark:text-amber-300">$1</span>')
    .replace(/"""(.*?)"""/g, '<span class="text-emerald-700 dark:text-emerald-400">"""$1"""</span>')
    .replace(/"(.*?)"/g, '<span class="text-emerald-600 dark:text-emerald-300">"$1"</span>')
    .replace(/([a-zA-Z_]+)\s*:/g, '<span class="text-blue-600 dark:text-blue-300">$1</span>:')
    .replace(/->\s*([a-zA-Z_]+)/g, '-> <span class="text-teal-600 dark:text-teal-300">$1</span>');

  return (
    <div key={i} className="table-row">
      <span className="table-cell text-slate-400 dark:text-slate-600 select-none pr-6 text-right w-8">{i + 1}</span>
      <span className="table-cell whitespace-pre" dangerouslySetInnerHTML={{ __html: formattedLine }}></span>
    </div>
  );
})}
          </code>
        </pre>
      </div>
    </div>
  );
}
