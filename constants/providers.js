import metamask from "@/assets/images/wallets/metamask.svg";
import wallet from "@/assets/images/wallets/wallet.svg";
import coinbase from "@/assets/images/wallets/coinbase.svg";

const PROVIDERS = [
  {
    img: metamask,
    alt: "MetaMask",
    title: "MetaMask",
    providerName: "injected",
    indetifier: "isMetaMask",
    isInstalled: () => !!window.ethereum,
  },
  {
    img: wallet,
    alt: "Wallet Connect",
    title: "Wallet Connect",
    providerName: "walletconnect",
    supportedChains: [1],
  },
  {
    img: coinbase,
    alt: "Coinbase",
    title: "Coinbase",
    providerName: "walletlink",
    supportedChains: [1],
    indetifier: "isCoinbase",
    // isInstalled: () => !!window.ethereum,
  },
];

export default PROVIDERS;
