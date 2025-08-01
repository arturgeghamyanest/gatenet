import Web3 from "web3";
import detectEthereumProvider from "@metamask/detect-provider";

import WalletConnectProvider from "@walletconnect/web3-provider";
import WalletLink from "walletlink";
import Fortmatic from "fortmatic";
import BigNumber from "bignumber.js";

import CONTRACTS from "@/contracts/addresses";
import { getChainById } from "@/constants/networks";

import ERC20_ABI from "@/contracts/abis/ERC20";

export default (ctx, inject) => {
  let provider;
  let chainID = ctx.env.app.defaultChainId;
  const web3obj = new Web3(getChainById(chainID).url);

  const $contracts = {
    tokens: {},
    strategies: [],
  };

  const $multicall = (data) => {
    return $contracts.multicall.methods
      .aggregate(
        data.map((d) => ({
          target: d._parent._address,
          callData: d.encodeABI(),
        }))
      )
      .call()
      .then(({ returnData }) =>
        returnData.map((d, i) => {
          const types = data[i]._method.outputs;
          const r = web3obj.eth.abi.decodeParameters(
            types.map(({ type }) => type),
            d
          );
          if (types.length === 1) {
            return r[0];
          }
          const resultObject = {};
          types.forEach(({ name }, index) => {
            resultObject[name] = r[index];
          });
          return resultObject;
        })
      );
  };

  const setChainId = async (id) => {
    if (chainID !== id) {
      ctx.app.store.commit("web3/SET_LOADING", true);
    }
    chainID = id;

    try {
      Object.keys(CONTRACTS).forEach((contractName) => {
        // if (!CONTRACTS[contractName][chainID]) {
        //   throw new Error(`Missing address for ${contractName} on ${chainId}`);
        // }
        if (contractName.toUpperCase().includes("TOKEN")) {
          $contracts.tokens[
            contractName.toUpperCase().replace("TOKEN", "")
          ]._address = CONTRACTS[contractName][chainID];
        } else {
          $contracts[
            contractName[0].toLocaleLowerCase() + contractName.slice(1)
          ]._address = CONTRACTS[contractName][chainID];
        }
      });
    } catch (e) {
      console.error(e);
    } finally {
      ctx.app.store.commit("web3/SET_CHAIN_ID", chainID);
      ctx.app.store.commit("web3/SET_LOADING", false);
    }
  };

  Object.keys(CONTRACTS).forEach((contractName) => {
    let ABI;
    const contractNameUppercase = `${contractName[0].toUpperCase()}${contractName.slice(
      1
    )}`;
    if (contractName.toUpperCase().includes("TOKEN")) {
      try {
        ABI = require(`@/contracts/abis/${contractNameUppercase}.json`);
      } catch (e) {
        ABI = ERC20_ABI;
      }
      $contracts.tokens[contractName.toUpperCase().replace("TOKEN", "")] =
        new web3obj.eth.Contract(ABI, CONTRACTS[contractName][chainID]);
    } else {
      ABI = require(`@/contracts/abis/${contractNameUppercase}.json`);
      $contracts[contractName[0].toLocaleLowerCase() + contractName.slice(1)] =
        new web3obj.eth.Contract(ABI, CONTRACTS[contractName][chainID]);
    }
  });

  setChainId(chainID);

  const interval = setInterval(async () => {
    try {
      provider = await detectEthereumProvider(1000);
      if (provider) {
        web3obj.setProvider(provider);
        clearInterval(interval);
      }
    } catch (e) {
      // console.error(e);
    }
  }, 1500);

  const web3 = () => {
    return web3obj;
  };

  const ethereum = () => {
    return provider;
  };

  const setWeb3Provider = async (p) => {
    let providerObject;
    switch (p) {
      case "injected":
        providerObject = window.ethereum;
        break;
      case "walletlink": {
        const walletLink = new WalletLink({
          darkMode: false,
          // appLogoUrl: "https://example.com/logo.png",
          // darkMode: "false"
        });
        providerObject = walletLink.makeWeb3Provider(
          `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`,
          1
        );
        break;
      }
      case "walletconnect":
        providerObject = new WalletConnectProvider({
          rpc: {
            1: "https://api.exio.dev/1/proxy",
          },
        });
        break;
      case "fortmatic": {
        const fm = new Fortmatic(process.env.FORTMATIC_KEY);
        providerObject = fm.getProvider();
        break;
      }
      case "binance": {
        providerObject = window.BinanceChain;
        break;
      }
    }

    web3obj.setProvider(providerObject);
    provider = providerObject;
    await provider.enable();
    setChainId(await web3obj.eth.getChainId());
    provider.on("chainChanged", (id) => {
      setChainId(parseInt(id));
    });
  };

  const chainId = () => {
    return chainID;
  };

  const $bigNumber = (n) => {
    return new BigNumber(n);
  };

  ctx.$web3 = web3;
  ctx.$ethereum = ethereum;
  ctx.$setWeb3Provider = setWeb3Provider;
  ctx.$chainId = chainId;
  ctx.$contracts = $contracts;
  ctx.$multicall = $multicall;
  ctx.$bigNumber = $bigNumber;

  inject("contracts", $contracts);
  inject("multicall", $multicall);
  inject("bigNumber", $bigNumber);
  inject("web3", web3);
  inject("ethereum", ethereum);
  inject("setWeb3Provider", setWeb3Provider);
  inject("chainId", chainId);
};
