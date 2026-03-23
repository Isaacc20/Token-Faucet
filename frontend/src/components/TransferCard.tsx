export function TransferCard({ 
  transferAddress, 
  setTransferAddress, 
  transferAmount, 
  setTransferAmount, 
  onTransfer,
  loading
}: {
  transferAddress: string;
  setTransferAddress: (v: string) => void;
  transferAmount: string;
  setTransferAmount: (v: string) => void;
  onTransfer: () => void;
  loading?: boolean;
}) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 transition-all duration-300 hover:border-violet-500/30">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-violet-500/10 text-violet-400 rounded-2xl flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
        </div>
        <h3 className="text-xl font-bold">Transfer</h3>
      </div>
      
      <div className="space-y-4">
        <div className="group">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1 group-focus-within:text-violet-400">Recipient Address</label>
          <input 
            type="text" 
            placeholder="0x..." 
            className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-3 text-slate-200 outline-none transition-all placeholder:text-slate-700 focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/5"
            value={transferAddress}
            onChange={(e) => setTransferAddress(e.target.value)}
          />
        </div>
        
        <div className="group">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1 group-focus-within:text-violet-400">Amount (FCT)</label>
          <input 
            type="number" 
            placeholder="0" 
            className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-3 text-slate-200 outline-none transition-all placeholder:text-slate-700 focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/5"
            value={transferAmount}
            onChange={(e) => setTransferAmount(e.target.value)}
          />
        </div>

        <button 
          className="w-full py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-violet-900/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-2" 
          onClick={onTransfer} 
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Send Tokens'}
        </button>
      </div>
    </div>
  );
}
