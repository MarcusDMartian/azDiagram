export default function WorkspaceCard({ title, description, status, lastUpdated }) {
  return (
    <div className="glass-card p-6 animate-fade-in flex flex-col gap-4 hover:border-indigo-500/50 transition-all group cursor-pointer">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors">{title}</h3>
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          status === 'Completed' ? 'bg-green-500/20 text-green-400' : 
          status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-500/20 text-slate-400'
        }`}>
          {status}
        </span>
      </div>
      <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">
        {description}
      </p>
      <div className="mt-auto pt-4 border-t border-slate-700/50 flex justify-between items-center">
        <span className="text-xs text-slate-500">Updated {lastUpdated}</span>
        <button className="text-indigo-400 text-sm font-medium flex items-center gap-1 hover:underline">
          Open →
        </button>
      </div>
    </div>
  );
}
