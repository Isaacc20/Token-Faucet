import { useMemo, useCallback } from "react";
import { useTokenContract } from "../useContracts";

export function useRead() {
    const tokenContract = useTokenContract();

    const getSymbol = useCallback(() => {
        return tokenContract?.symbol();
    }, [tokenContract]);

    const getName = useCallback(() => {
        return tokenContract?.name();
    }, [tokenContract]);

    const getTotalSupply = useCallback(() => {
        return tokenContract?.totalSupply();
    }, [tokenContract]);

    const getBalanceOf = useCallback((address: string) => {
        return tokenContract?.balanceOf(address);
    }, [tokenContract]);

    const getRemainingCooldown = useCallback((user: string) => {
        return tokenContract?.getRemainingCooldown(user);
    }, [tokenContract]);
    
    const getMaxSupply = useCallback(() => {
        return tokenContract?.MAX_SUPPLY();
    }, [tokenContract]);

    return useMemo(() => ({
        getSymbol,
        getName,
        getTotalSupply,
        getBalanceOf,
        getRemainingCooldown,
        getMaxSupply
    }), [getSymbol, getName, getTotalSupply, getBalanceOf, getRemainingCooldown, getMaxSupply]);
}