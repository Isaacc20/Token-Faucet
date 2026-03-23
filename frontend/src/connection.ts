import { createAppKit } from "@reown/appkit/react";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import { liskSepolia as rawliskSepolia, type AppKitNetwork } from "@reown/appkit/networks";


// 1. Get projectId
const projectId = import.meta.env.VITE_APPKIT_PROJECT_ID;

console.log(projectId, import.meta.env.VITE_LISK_TESTNET_RPC_URL);

export const liskSepoliaTestnet: AppKitNetwork = {
    ...rawliskSepolia,
    id: 4202,
    chainNamespace: "eip155",
    caipNetworkId: "eip155:31",
};

// 2. Set the networks
const networks: [AppKitNetwork, ...AppKitNetwork[]] = [
    liskSepoliaTestnet,
];

// 3. Create a metadata object - optional
const metadata = {
    name: "Token Minting Dapp",
    description: "A token minting dapp built on Rootstock",
    url: "https://mywebsite.com",
    icons: ["https://avatars.mywebsite.com/"],
};

// 4. Create a AppKit instance
export const appkit = createAppKit({
    adapters: [new EthersAdapter()],
    networks,
    metadata,
    projectId,
    allowUnsupportedChain: false,
    allWallets: "SHOW",
    defaultNetwork: liskSepoliaTestnet,
    enableEIP6963: true,
    features: {
        analytics: true,
        allWallets: true,
        email: false,
        socials: [],
    },
});

appkit.switchNetwork(liskSepoliaTestnet);