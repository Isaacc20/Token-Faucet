export function FaucetCard({ claimAmount, cooldownRemaining, onRequestTokens, formatTime, loading }: {
  claimAmount: number;
  cooldownRemaining: number;
  onRequestTokens: () => void;
  formatTime: (s: number) => string;
  loading?: boolean;
}) {
  const isCooldown = cooldownRemaining > 0;

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center group transition-all duration-300 hover:border-cyan-500/30">
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${isCooldown ? 'bg-amber-500/10 text-amber-500' : 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v10"/><path d="M16 10H8"/><path d="M16 4h4a2 2 0 0 1 2 2v1h-7"/><path d="M8 4H4a2 2 0 0 0-2 2v1h6"/><path d="M22 7H2"/><path d="M7 21a2 2 0 0 1-2-2v-5h14v5a2 2 0 0 1-2 2Z"/></svg>
      </div>
      
      <h3 className="text-xl font-bold mb-2">Token Faucet</h3>
      <p className="text-slate-400 text-sm mb-8">Claim your daily rewards of <span className="text-slate-200 font-bold">{claimAmount} FCT</span> tokens instantly.</p>
      
      <button 
        className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
          isCooldown 
            ? 'bg-slate-800 text-slate-500 border border-slate-700' 
            : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-900/20 active:scale-95'
        }`}
        onClick={onRequestTokens}
        disabled={isCooldown || loading}
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Requesting...</span>
          </>
        ) : isCooldown ? (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>{formatTime(cooldownRemaining)}</span>
          </>
        ) : (
          'Request Tokens'
        )}
      </button>
    </div>
  );
}
