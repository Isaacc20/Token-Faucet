/// <reference types="vite/client" />
import { useMemo } from "react";
import useRunners from "./useRunners";
import { Contract } from "ethers";
import { faucetTokenAbi } from "../ABI/token";
import { getAddress } from "ethers";

export const useTokenContract = (withSigner = false) => {
  const { readOnlyProvider, signer } = useRunners();

  return useMemo(() => {
    if (withSigner) {
      if (!signer) return null;
      return new Contract(
        getAddress(import.meta.env.VITE_TOKEN_CONTRACT_ADDRESS),
        faucetTokenAbi,
        signer
      );
    }
    return new Contract(
      getAddress(import.meta.env.VITE_TOKEN_CONTRACT_ADDRESS),
      faucetTokenAbi,
      readOnlyProvider
    );
  }, [readOnlyProvider, signer, withSigner]);
};