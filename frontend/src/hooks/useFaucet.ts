import { useState } from 'react';
import { useWrite } from './specific/useWrite';
import { toast } from 'react-toastify';

export function useFaucet({ 
  cooldownRemaining, 
  addActivity,
  refreshData
}: { 
  cooldownRemaining: number;
  addActivity: (type: string, msg: string) => void;
  refreshData: () => Promise<void>;
}) {
  const [loading, setLoading] = useState(false);
  const { requestToken } = useWrite();

  const handleRequestTokens = async () => {
    if (cooldownRemaining > 0) return;
    
    try {
      setLoading(true);
      const tx = await requestToken();
      if (tx) {
        addActivity('Faucet', `Requesting tokens...`);
        const resolveAfterWait = async () => {
          await tx.wait();
          addActivity('Faucet', `Successfully claimed tokens!`);
          await refreshData();
        };

        toast.promise(
          resolveAfterWait(),
          {
            pending: 'Claiming your 100 FCT tokens...',
            success: 'Tokens claimed successfully! 🎉',
            error: 'Failed to claim tokens. Please try again.'
          }
        );
      }
    } catch (error: any) {
      addActivity('Error', `Faucet failed...`);
      if (error?.code === 'INSUFFICIENT_FUNDS') {
        toast.error("You don't have enough gas to process this transaction. Please top up your wallet.");
      } else {
        toast.error(error?.reason || error?.message || "Failed to request tokens");
      }
    } finally {
      setLoading(false);
    }
  };

  return { handleRequestTokens, loading };
}
