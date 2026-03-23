import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { useEffect } from 'react';

export function useWallet(addActivity: (type: string, msg: string) => void) {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();

  useEffect(() => {
    if (isConnected && address) {
      addActivity('System', `Wallet connected: ${address.slice(0, 6)}...`);
    }
  }, [isConnected, address]);

  const handleConnect = () => {
    open();
  };

  return { isConnected, walletAddress: address || '', handleConnect };
}
