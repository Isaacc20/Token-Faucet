export function MintCard({ 
  adminMintAmount, 
  setAdminMintAmount, 
  onMint, 
  totalSupply, 
  maxSupply,
  loading 
}: {
  adminMintAmount: string;
  setAdminMintAmount: (v: string) => void;
  onMint: () => void;
  totalSupply: number;
  maxSupply: number;
  loading?: boolean;
}) {
  const remaining = maxSupply - totalSupply;

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 relative overflow-hidden transition-all duration-300 hover:border-rose-500/30">
      <div className="absolute top-0 right-0 p-4">
        <span className="bg-rose-500/10 text-rose-500 text-[10px] font-black uppercase px-3 py-1 rounded-full border border-rose-500/20">Admin Only</span>
      </div>

      <div className="flex items-center space-x-3 mb-6 font-bold text-xl">
        <div className="w-12 h-12 bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/></svg>
        </div>
        <h3>Admin Mint</h3>
      </div>

      <div className="space-y-4">
        <div className="group">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1 group-focus-within:text-rose-400">Mint Amount</label>
          <input 
            type="number" 
            placeholder="0" 
            className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-3 text-slate-200 outline-none transition-all placeholder:text-slate-700 focus:border-rose-500/50 focus:ring-4 focus:ring-rose-500/5"
            value={adminMintAmount}
            onChange={(e) => setAdminMintAmount(e.target.value)}
          />
        </div>

        <div className="bg-slate-950/30 rounded-2xl p-4 flex justify-between items-center text-xs">
          <span className="text-slate-500 font-bold uppercase tracking-tighter">Availability</span>
          <span className="text-slate-300 font-mono">{remaining.toLocaleString()} FCT</span>
        </div>

        <button 
          className="w-full py-4 bg-rose-600 hover:bg-rose-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-rose-900/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed" 
          onClick={onMint}
          disabled={!adminMintAmount || Number(adminMintAmount) <= 0 || Number(adminMintAmount) > remaining || loading}
        >
          {loading ? 'Minting...' : 'Confirm Mint'}
        </button>
      </div>
    </div>
  );
}
