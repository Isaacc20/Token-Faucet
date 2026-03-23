export function Navbar({ isConnected, walletAddress, onConnect }: {
  isConnected: boolean;
  walletAddress: string;
  onConnect: () => void;
}) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-cyan-900/40">F</div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white hidden sm:block">FaucetToken</h2>
        </div>
        
        <button 
          onClick={onConnect} 
          className={`flex items-center space-x-2 px-6 py-2.5 rounded-2xl font-medium transition-all duration-300 border ${
            isConnected 
              ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400' 
              : 'bg-cyan-600 border-cyan-500 text-white hover:bg-cyan-500 hover:scale-105 shadow-lg shadow-cyan-900/20'
          }`}
        >
          {isConnected ? (
            <>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>{walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}</span>
            </>
          ) : (
            'Connect Wallet'
          )}
        </button>
      </div>
    </nav>
  );
}
