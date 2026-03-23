import React, { useState, useEffect, useCallback, useRef } from 'react';
import { formatEther } from 'ethers';

// Hooks
import { useActivities } from './hooks/useActivities';
import { useWallet } from './hooks/useWallet';
import { useCountdown } from './hooks/useCountdown';
import { useFaucet } from './hooks/useFaucet';
import { useTransfer } from './hooks/useTransfer';
import { useMint } from './hooks/useMint';
import { useRead } from './hooks/specific/useRead';
import { useTokenContract } from './hooks/useContracts';
import { useAppKitAccount } from '@reown/appkit/react';

// Components
import { Navbar } from './components/Navbar';
import { TokenOverview } from './components/TokenOverview';
import { FaucetCard } from './components/FaucetCard';
import { TransferCard } from './components/TransferCard';
import { MintCard } from './components/MintCard';
import { ActivityList } from './components/ActivityList';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  const [balance, setBalance] = useState(0);
  const [totalSupply, setTotalSupply] = useState(0);
  const [maxSupply, setMaxSupply] = useState(0); 
  const [claimAmount, setClaimAmount] = useState(0);  
  const [tokenName, setTokenName] = useState('Faucet Tocken');
  const [tokenSymbol, setTokenSymbol] = useState('FCT');
  const [nextClaimTime, setNextClaimTime] = useState<Date | null>(null);

  const { activities, addActivity } = useActivities();
  const { isConnected, walletAddress, handleConnect } = useWallet(addActivity);
  const { cooldownRemaining } = useCountdown(nextClaimTime, () => setNextClaimTime(null));

  const { getTotalSupply, getBalanceOf, getRemainingCooldown, getName, getSymbol, getMaxSupply } = useRead();
  const tokenContract = useTokenContract();

  const { address, status } = useAppKitAccount();
  const isInitializing = status === 'connecting' || status === 'reconnecting';

  // Use a ref to track if we've already fetched static data to avoid redundant calls
  const staticDataFetched = useRef(false);

  const refreshData = useCallback(async (isInitial = false) => {
    if (!tokenContract) return;

    try {
      // 1. Fetch static data once
      if (!staticDataFetched.current || isInitial) {
          try {
              const [name, symbol, max, claim] = await Promise.all([
                  getName(),
                  getSymbol(),
                  getMaxSupply(),
                  tokenContract.CLAIM_AMOUNT()
              ]);
              if (name) setTokenName(name);
              if (symbol) setTokenSymbol(symbol);
              if (max) setMaxSupply(Number(formatEther(max)));
              if (claim) setClaimAmount(Number(formatEther(claim)));
              staticDataFetched.current = true;
          } catch (e) {
              console.warn("Failed to fetch some static token data", e);
          }
      }

      // 2. Fetch dynamic data (Supply always, Balance if connected)
      try {
          const _totalSupply = await getTotalSupply();
          if (_totalSupply !== undefined) setTotalSupply(Number(formatEther(_totalSupply)));
      } catch(e) {}

      if (address) {
          try {
              const [_balance, _remaining] = await Promise.all([
                  getBalanceOf(address),
                  getRemainingCooldown(address)
              ]);
              
              if (_balance !== undefined) setBalance(Number(formatEther(_balance)));
              
              if (_remaining !== undefined) {
                  const remSeconds = Number(_remaining);
                  if (remSeconds > 0) {
                      setNextClaimTime(new Date(Date.now() + remSeconds * 1000));
                  } else {
                      setNextClaimTime(null);
                  }
              }
          } catch (e) {}
      } else {
        setBalance(0);
        setNextClaimTime(null);
      }
    } catch (error) {
      console.error("Error refreshing data:", error);
    }
  }, [getTotalSupply, getBalanceOf, getRemainingCooldown, getName, getSymbol, getMaxSupply, address, tokenContract]);

  useEffect(() => {
    refreshData(true);
    // Increase polling to 30 seconds to avoid 429 errors
    const interval = setInterval(() => refreshData(false), 30000);
    return () => clearInterval(interval);
  }, [refreshData]);

  const { handleRequestTokens, loading: faucetLoading } = useFaucet({
    cooldownRemaining,
    addActivity,
    refreshData: () => refreshData(false)
  });

  const {
    transferAddress,
    setTransferAddress,
    transferAmount,
    setTransferAmount,
    handleTransfer,
    loading: transferLoading
  } = useTransfer({ 
    addActivity, 
    refreshData: () => refreshData(false) 
  });

  const { adminMintAmount, setAdminMintAmount, handleMint, loading: mintLoading } = useMint({
    totalSupply,
    maxSupply,
    addActivity,
    refreshData: () => refreshData(false),
    walletAddress: address || ''
  });

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500/30">
      <Navbar isConnected={!!address} walletAddress={address || ''} onConnect={handleConnect} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isInitializing ? (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-400 font-medium">Synchronizing with blockchain...</p>
          </div>
        ) : !address ? (
          <div className="max-w-2xl mx-auto backdrop-blur-sm bg-slate-900/50 border border-slate-800 rounded-3xl p-10 text-center shadow-2xl">
            <div className="w-20 h-20 bg-cyan-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-cyan-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
            </div>
            <h1 className="text-4xl font-bold mb-4 tracking-tight">Access the FaucetToken Ecosystem</h1>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Connect your decentralized wallet to claim FCT tokens, manage your balance, and explore the future of finance.
            </p>
            <button 
              onClick={handleConnect} 
              className="w-full sm:w-auto px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-semibold transition-all shadow-lg shadow-cyan-900/20 active:scale-95"
            >
              Securely Connect Wallet
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <TokenOverview 
                    name={tokenName}
                    symbol={tokenSymbol}
                    balance={balance}
                    totalSupply={totalSupply}
                    maxSupply={maxSupply}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FaucetCard 
                      claimAmount={claimAmount}
                      cooldownRemaining={cooldownRemaining}
                      onRequestTokens={handleRequestTokens}
                      formatTime={formatTime}
                      loading={faucetLoading}
                    />

                    <TransferCard
                      transferAddress={transferAddress}
                      setTransferAddress={setTransferAddress}
                      transferAmount={transferAmount}
                      setTransferAmount={setTransferAmount}
                      onTransfer={handleTransfer}
                      loading={transferLoading}
                    />
                </div>
              </div>

              <div className="space-y-8">
                <MintCard
                  adminMintAmount={adminMintAmount}
                  setAdminMintAmount={setAdminMintAmount}
                  onMint={handleMint}
                  totalSupply={totalSupply}
                  maxSupply={maxSupply}
                  loading={mintLoading}
                />
                <ActivityList activities={activities} />
              </div>
            </div>
          </div>
        )}
      </main>
      <ToastContainer theme="dark" position="top-right" />
    </div>
  );
}
