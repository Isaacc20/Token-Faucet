import { ethers } from "ethers";

interface TokenOverviewProps {
  name: string;
  symbol: string;
  balance: number;
  totalSupply: number;
  maxSupply: number;
}

export function TokenOverview({ name, symbol, balance, totalSupply, maxSupply }: TokenOverviewProps) {
  return (
    <div className="backdrop-blur-sm bg-slate-900/40 border border-slate-800 rounded-[2rem] p-8 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-slate-400 font-medium mb-1 uppercase tracking-wider text-xs">Contract Verified</h3>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            {name} <span className="text-cyan-500 text-sm bg-cyan-500/10 px-3 py-1 rounded-full">{symbol}</span>
          </h2>
        </div>
        
        <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800/50 flex flex-col items-end">
          <span className="text-slate-500 text-xs font-medium mb-1">YOUR BALANCE</span>
          <span className="text-3xl font-black bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            {balance.toLocaleString()} <span className="text-lg font-bold text-cyan-500">{symbol}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
        <div className="space-y-1">
          <p className="text-slate-500 text-xs font-bold uppercase">Total Supply</p>
          <p className="text-lg font-semibold text-slate-100">{totalSupply.toLocaleString()}</p>
        </div>
        <div className="space-y-1 border-l border-slate-800 pl-6">
          <p className="text-slate-500 text-xs font-bold uppercase">Max Supply</p>
          <p className="text-lg font-semibold text-slate-100">{maxSupply.toLocaleString()}</p>
        </div>
        <div className="space-y-1 border-l border-slate-800 pl-6">
          <p className="text-slate-500 text-xs font-bold uppercase">Network</p>
          <p className="text-lg font-semibold text-cyan-500">Sepolia</p>
        </div>
        <div className="space-y-1 border-l border-slate-800 pl-6">
          <p className="text-slate-500 text-xs font-bold uppercase">Standard</p>
          <p className="text-lg font-semibold text-slate-100">ERC20</p>
        </div>
      </div>
    </div>
  );
}
