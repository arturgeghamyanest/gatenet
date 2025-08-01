import BigNumber from "bignumber.js";

export const state = () => {
  return {
    totalStakes: 0,
    stakedToken: new BigNumber(0),
    pendingReward: new BigNumber(0),
    pendingFee: new BigNumber(0),
    stakes: [],
  };
};

export const actions = {
  async load({ commit, rootState }) {
    try {
      const currentBlock = await this.$web3().eth.getBlockNumber();
      const { address } = rootState.auth;
      const {
        totalStakes = 0,
        totalCompoundStakes = 0,
        pendingReward = 0,
        pendingFee = 0,
      } = await this.$multicall([
        this.$contracts.staking.methods.totalUserStakes(address),
        this.$contracts.compound.methods.userInfo(address),
        this.$contracts.staking.methods.pendingReward(address),
        this.$contracts.staking.methods.pendingFee(address),
      ]).then((r) => {
        return {
          totalStakes: Number(r[0]),
          totalCompoundStakes: r[1],
          pendingReward: new BigNumber(this.$web3().utils.fromWei(r[2])),
          pendingFee: new BigNumber(this.$web3().utils.fromWei(r[3])),
        };
      });
      let stakes = [];
      if (totalStakes > 0) {
        const stakesData = Array(totalStakes)
          .fill()
          .map((a, i) => {
            return this.$contracts.staking.methods.stakes(address, i);
          });
        stakes = await this.$multicall(stakesData);
      }
      stakes.push({
        amount: totalCompoundStakes.shares,
        stakeBlock: totalCompoundStakes.stakeBlock,
      });
      commit("SET_DATA", {
        totalStakes,
        pendingReward,
        pendingFee,
        stakes: stakes.map((stake) => ({
          ...stake,
          amount: new BigNumber(stake.amount),
          isLocked:
            currentBlock - stake.stakeBlock < rootState.stats.lockPeriod,
        })),
      });
    } catch (error) {
      console.log(error);
    }
  },

  // Claim Staking
  claim({ dispatch }) {
    return dispatch(
      "transactions/send",
      {
        callback: this.$contracts.staking.methods.claim(),
      },
      { root: true }
    ).then(() => {
      dispatch("load");
      dispatch("stats/load", {}, { root: true });
    });
  },

  deposit({ dispatch }, { stakeAmount, isAutoCompounding }) {
    return dispatch(
      "transactions/send",
      {
        callback: isAutoCompounding
          ? this.$contracts.compound.methods.deposit(
              this.$web3().utils.toWei(stakeAmount.toString())
            )
          : this.$contracts.staking.methods.stake(
              this.$web3().utils.toWei(stakeAmount.toString())
            ),
      },
      { root: true }
    ).then(() => {
      dispatch("load");
      dispatch("stats/load", {}, { root: true });
    });
  },

  unstake({ dispatch }, stake) {
    return dispatch(
      "transactions/send",
      {
        callback: this.$contracts.staking.methods.unstake(
          this.$web3().utils.toWei(stake.amount.toString()),
          stake.index
        ),
      },
      { root: true }
    ).then(() => {
      dispatch("load");
      dispatch("stats/load", {}, { root: true });
    });
  },

  unstakeAll({ dispatch }) {
    return dispatch(
      "transactions/send",
      {
        callback: this.$contracts.staking.methods.unstakeAll(),
      },
      { root: true }
    ).then(() => {
      dispatch("load");
      dispatch("stats/load", {}, { root: true });
    });
  },
};

export const mutations = {
  SET_DATA(state, data) {
    for (const key in data) {
      state[key] = data[key];
    }
  },
};

export const getters = {
  data: (state) => state,
  stakes: ({ stakes }) => stakes,
  stakedToken: ({ stakedToken }) => stakedToken,
  pendingReward: ({ pendingReward, pendingFee }) =>
    pendingReward.plus(pendingFee),
  totalStaked: ({ stakes }) =>
    stakes.reduce((t, n) => t.plus(n.amount), new BigNumber(0)).div("1e18"),
  totalUnstakeable: ({ stakes }) =>
    stakes
      .filter(({ isLocked }) => !isLocked)
      .reduce((t, n) => t.plus(n.amount), new BigNumber(0))
      .div("1e18"),
};
