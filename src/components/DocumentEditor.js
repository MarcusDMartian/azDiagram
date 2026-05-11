'use client';

export default function DocumentEditor({ content, onUpdate, title }) {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-100">{title}</h2>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 bg-slate-800 text-xs text-slate-300 rounded hover:bg-slate-700 transition-all">
            Copy Markdown
          </button>
          <button className="px-3 py-1.5 bg-indigo-600 text-xs text-white rounded hover:bg-indigo-500 transition-all">
            Save Changes
          </button>
        </div>
      </div>
      
      <div className="flex-grow glass-card bg-slate-900/30 p-0 overflow-hidden flex flex-col">
        <textarea
          className="w-full h-full p-8 bg-transparent text-slate-300 font-mono text-sm leading-relaxed focus:outline-none resize-none"
          value={content}
          onChange={(e) => onUpdate(e.target.value)}
        />
      </div>
    </div>
  );
}
