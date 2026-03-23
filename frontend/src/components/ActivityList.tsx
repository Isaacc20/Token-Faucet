export function ActivityList({ activities }: { activities: any[] }) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 shadow-xl">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
        Recent Activity
      </h3>
      
      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
        {activities.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-slate-600 text-sm italic">No recent activities on this account</p>
          </div>
        ) : (
          activities.map((activity, index) => (
            <div 
              key={index} 
              className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800/50 flex items-start gap-4 animate-in fade-in slide-in-from-right-4 transition-all hover:bg-slate-900/60"
            >
              <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                activity.type === 'Faucet' ? 'bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]' :
                activity.type === 'Transfer' ? 'bg-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.5)]' :
                activity.type === 'Admin' ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]' :
                'bg-slate-500 shadow-[0_0_8px_rgba(100,116,139,0.5)]'
              }`}></div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{activity.type}</span>
                  <span className="text-[10px] text-slate-600 font-mono">{activity.timestamp.toLocaleTimeString()}</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed truncate">{activity.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
