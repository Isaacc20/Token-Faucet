import { useState } from 'react';
import { useWrite } from './specific/useWrite';
import { parseEther } from 'ethers';
import { toast } from 'react-toastify';

export function useTransfer({ addActivity, refreshData }: {
  addActivity: (type: string, msg: string) => void;
  refreshData: () => Promise<void>;
}) {
  const [transferAddress, setTransferAddress] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { transfer } = useWrite();

  const handleTransfer = async () => {
    if (!transferAddress || !transferAmount) {
      toast.warn("Please fill in both fields");
      return;
    }
    const amountNum = Number(transferAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast.warn("Please enter a valid amount");
      return;
    }

    try {
      setLoading(true);
      const weiAmount = parseEther(transferAmount);
      
      const tx = await transfer(transferAddress, weiAmount.toString());
      if (tx) {
        addActivity('Transfer', `Transferring...`);
        
        const resolveAfterWait = async () => {
          await tx.wait();
          addActivity('Transfer', `Transferred ${transferAmount} FCT to ${transferAddress.slice(0,6)}...`);
          setTransferAddress('');
          setTransferAmount('');
          await refreshData();
        };

        toast.promise(
          resolveAfterWait(),
          {
            pending: `Sending ${transferAmount} FCT...`,
            success: `Sent ${transferAmount} FCT successfully!`,
            error: 'Transfer failed'
          }
        );
      }
    } catch (error: any) {
      addActivity('Error', `Transfer failed...`);
      if (error?.code === 'INSUFFICIENT_FUNDS') {
        toast.error("You don't have enough gas to process this transaction. Please top up your wallet.");
      } else {
        toast.error(error?.reason || error?.message || "Transfer failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return { transferAddress, setTransferAddress, transferAmount, setTransferAmount, handleTransfer, loading };
}
