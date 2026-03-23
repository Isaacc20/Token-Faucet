import { useState } from 'react';
import { useWrite } from './specific/useWrite';
import { parseEther } from 'ethers';
import { toast } from 'react-toastify';

export function useMint({ totalSupply, maxSupply, addActivity, refreshData, walletAddress }: {
  totalSupply: number;
  maxSupply: number;
  addActivity: (type: string, msg: string) => void;
  refreshData: () => Promise<void>;
  walletAddress: string;
}) {
  const [adminMintAmount, setAdminMintAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { mint } = useWrite();

  const handleMint = async () => {
    const amountNum = Number(adminMintAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      toast.warn("Invalid mint amount");
      return;
    }
    if (totalSupply + amountNum > maxSupply) {
      toast.error("Cannot mint: Exceeds max supply");
      return;
    }

    try {
      setLoading(true);
      const weiAmount = parseEther(adminMintAmount);
      
      const tx = await mint(walletAddress, weiAmount.toString());
      if (tx) {
        addActivity('Admin', `Minting ${adminMintAmount} FCT...`);
        
        const resolveAfterWait = async () => {
          await tx.wait();
          addActivity('Admin', `Minted ${adminMintAmount} FCT`);
          setAdminMintAmount('');
          await refreshData();
        };

        toast.promise(
          resolveAfterWait(),
          {
            pending: `Minting ${adminMintAmount} FCT tokens...`,
            success: `Minted ${adminMintAmount} FCT successfully!`,
            error: 'Minting failed'
          }
        );
      }
    } catch (error: any) {
      addActivity('Error', `Mint failed...`);
      if (error?.code === 'INSUFFICIENT_FUNDS') {
        toast.error("You don't have enough gas to process this transaction. Please top up your wallet.");
      } else {
        toast.error(error?.reason || error?.message || "Mint failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return { adminMintAmount, setAdminMintAmount, handleMint, loading };
}
