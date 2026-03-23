import { useTokenContract } from "../useContracts";

export function useWrite() {
    const tokenContract = useTokenContract(true);

    const requestToken = () => {
        const tx = tokenContract?.requestToken();
        return tx;
    }

    const mint = (to: string, amount: string) => {
        const tx = tokenContract?.mint(to, amount);
        return tx;
    }

    const transfer = (to: string, amount: string) => {
        const tx = tokenContract?.transfer(to, amount);
        return tx;
    }

    return {
        requestToken,
        mint,
        transfer
    }
}