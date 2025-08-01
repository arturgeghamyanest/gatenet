import value from "@/assets/images/icons/value-icon.svg";
import gate from "@/assets/images/icons/gate-icon.svg";
import apr from "@/assets/images/icons/apr-icon.svg";
import rewards from "@/assets/images/icons/rewards-icon.svg";
import valueBg from "@/assets/images/icons/value-bg.svg";
import gateBg from "@/assets/images/icons/gate-bg.svg";
import aprBg from "@/assets/images/icons/apr-bg.svg";
import rewardsBg from "@/assets/images/icons/rewards-bg.svg";
import { mapGetters, mapActions } from "vuex";

export default {
  computed: {
    ...mapGetters({
      stats: "stats/data",
      stakedToken: "user/staking/stakedToken",
      totalStaked: "user/staking/totalStaked",
      pendingReward: "user/staking/pendingReward",
      address: "auth/address",
    }),
    cards() {
      return [
        {
          img: value,
          bgImg: valueBg,
          price: this.totalStaked.times(this.stats.tokenPrice),
          name: "Total Value",
          usd: "$",
          headerColor: "bg-green",
        },
        {
          img: gate,
          bgImg: gateBg,
          price: this.totalStaked,
          name: "Staked GATE",
          value: "GATE",
          hasButton: true,
          headerColor: "bg-primary",
        },
        {
          img: apr,
          bgImg: aprBg,
          price: this.stats.apr,
          name: "APR",
          value: "%",
          headerColor: "bg-secondary",
        },
        {
          img: rewards,
          bgImg: rewardsBg,
          price: this.pendingReward,
          name: "Claimable Rewards",
          value: "GATE",
          hasButton: true,
          isWeb3Button: true,
          buttonName: "Claim All Rewards",
          headerColor: "bg-orange",
        },
      ];
    },
  },

  methods: {
    ...mapActions({
      claimRewards: "user/staking/claim",
      loadData: "user/staking/load",
    }),
  },

  watch: {
    address(from) {
      if (from) {
        this.loadData();
      }
    },
  },
};
