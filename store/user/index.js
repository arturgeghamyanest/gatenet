// import BigNumber from "bignumber.js";
// import VAULTS from "@/constants/vaults";
// import { ZERO_ADDRESS } from "~/constants/web3";

export const state = () => {
  return {
    id: null,
    referrer: null,
    referrerId: null,
    referrerHashid: null,
    hashid: null,
    transactionList: [],
    pollInterval: 10000,
  };
};

export const mutations = {
  SET_DATA(state, data) {
    for (const key in data) {
      state[key] = data[key];
    }
  },
  SET_TRANSUCTION_LIST(state, data) {
    state.transactionList.push(data)
  },
  CLEAR_TRANSUCTION_LIST(state) {
    state.transactionList = []
  },
  SET_POLLIINTERVAL(state, data) {
    state.pollInterval = data
  }
};

export const actions = {
  async loadData({ dispatch }) {
    try {
      // const { address } = rootState.auth;
      // const { id = null, referrer = null } = await this.$multicall([
      //   this.$contracts.staking.methods.addressToId(address),
      //   this.$contracts.staking.methods.userToReferrer(address),
      // ]).then((r) => {
      //   return {
      //     id: Number(r[0]),
      //     referrer: r[1] !== ZERO_ADDRESS ? r[1] : null,
      //   };
      // });
      // let referrerId = null;
      // if (referrer) {
      //   referrerId = Number(
      //     await this.$contracts.mlm.methods.addressToId(referrer).call()
      //   );
      // } else {
      //   referrerId = Number(await this.$localForage.getItem("rid"));
      // }
      dispatch("assets/loadBalances");
      // dispatch("investments/load");
      // dispatch("staking/load");
      // commit("SET_DATA", {
      //   id,
      //   referrer,
      //   referrerId,
      //   hashid: id ? this.$hashid.encode(id) : null,
      //   referrerHashid: referrerId ? this.$hashid.encode(referrerId) : null,
      // });
    } catch (error) {
      console.error(error);
    }
  },

  // withdraw and claim
  // withdrawAndClaim({ rootGetters, dispatch }, { pid, amount }) {
  //   return dispatch(
  //     "transactions/send",
  //     {
  //       callback: this.$contracts.vaultsBank.methods.withdraw(
  //         pid,
  //         rootGetters["web3/assets/parseUint"](
  //           VAULTS[pid].asset,
  //           amount
  //         ).toString()
  //       ),
  //     },
  //     { root: true }
  //   );
  // },

  // // Invest, deposit
  // deposit({ dispatch, rootGetters }, { referrer, amount, pid }) {
  //   amount = rootGetters["web3/assets/parseUint"](VAULTS[pid].asset, amount);
  //   return dispatch(
  //     "transactions/send",
  //     {
  //       callback: this.$contracts.vaultsBank.methods.deposit(
  //         pid,
  //         pid === 0 ? 0 : amount,
  //         referrer
  //       ),
  //       value: pid === 0 ? amount : 0,
  //     },
  //     { root: true }
  //   );
  // },

  // // Claim all
  // claimAll({ rootState, dispatch }) {
  //   if (rootState.auth.address) {
  //     return dispatch(
  //       "transactions/send",
  //       {
  //         callback: this.$contracts.vaultsBank.methods.claimAll(),
  //       },
  //       { root: true }
  //     );
  //   }
  // },

  // // Claim Dashboard
  // claim({ dispatch }, pid = 0) {
  //   return dispatch(
  //     "transactions/send",
  //     {
  //       callback: this.$contracts.vaultsBank.methods.claim(pid),
  //     },
  //     { root: true }
  //   );
  // },

  // // claim & pool
  // claimAndPool({ dispatch }, pid = 0) {
  //   return dispatch(
  //     "transactions/send",
  //     {
  //       callback: this.$contracts.vaultsBank.methods.claimAndDeposit(
  //         pid,
  //         0,
  //         0,
  //         0,
  //         Math.floor(Date.now() / 1000) + 86400
  //       ),
  //     },
  //     { root: true }
  //   );
  // },

  // claim & pool
  claimAndPoolBNB({ rootGetters, dispatch }, pid = 0) {
    return dispatch(
      "transactions/send",
      {
        callback: this.$contracts.vaultsBank.methods.claimAndDeposit(
          pid,
          0,
          0,
          0,
          Math.floor(Date.now() / 1000) + 86400
        ),
        value: rootGetters["stats/data"].gymPriceInBNB
          .times(rootGetters["user/investments/reward"](pid))
          .times("1e18")
          .toFixed(0),
      },
      { root: true }
    );
  },
};

export const getters = {
  id: ({ id }) => id,
  hashid: ({ hashid }) => {
    return hashid;
  },
  referrer: ({ referrer }) => referrer,
  referrerId: ({ referrerId }) => referrerId,
  referrerHashid: ({ referrerHashid }) => referrerHashid,
  transactionList: (state) =>state.transactionList,
  pollInterval: (state) =>state.pollInterval
  
};
