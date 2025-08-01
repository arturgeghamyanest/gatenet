import BigNumber from "bignumber.js";

export const state = () => {
  return {
    tokenPrice: new BigNumber(0),
    totalSupply: new BigNumber(0),
    totalStaked: new BigNumber(0),
    remainingPool: new BigNumber(0),
    minStakingAmount: new BigNumber(0),
    lockPeriod: 0,
    apr: 0,
  };
};

export const actions = {
  async load({ commit }) {
    try {
      const {
        data: {
          coin: { price: tokenPrice },
        },
      } = await this.$axios.get(
        "https://api.coinstats.app/public/v1/coins/gatenet?currency=USD"
      );
      const {
        totalStaked,
        totalSupply,
        stakingGYMBalance,
        rewardPerBlock,
        minStakingAmount,
        lockPeriod,
      } = await this.$multicall([
        this.$contracts.staking.methods.totalStaked(),
        this.$contracts.tokens.GATE.methods.totalSupply(),
        this.$contracts.tokens.GATE.methods.balanceOf(
          this.$contracts.staking.options.address
        ),
        this.$contracts.staking.methods.rewardPerBlock(),
        this.$contracts.staking.methods.minStakingAmount(),
        this.$contracts.staking.methods.lockPeriod(),
      ]).then((r) => ({
        totalStaked: new BigNumber(r[0]).div("1e18"),
        totalSupply: new BigNumber(r[1]).div("1e18"),
        stakingGYMBalance: new BigNumber(r[2]).div("1e18"),
        rewardPerBlock: new BigNumber(r[3]).div("1e18"),
        minStakingAmount: new BigNumber(r[4]).div("1e18"),
        lockPeriod: r[5],
      }));
      const apr = rewardPerBlock
        .times(100)
        .times(6402)
        .times(365)
        .div(totalStaked);
      const remainingPool = stakingGYMBalance.minus(totalStaked);
      commit("SET_DATA", {
        tokenPrice: new BigNumber(tokenPrice),
        totalStaked,
        totalSupply,
        remainingPool,
        lockPeriod,
        minStakingAmount,
        apr,
      });
    } catch (error) {
      console.error(error);
    }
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
};
