import price from "@/assets/images/icons/price-icon.svg";
import supply from "@/assets/images/icons/supply-icon.svg";
import staked from "@/assets/images/icons/staked-icon.svg";
import pool from "@/assets/images/icons/pool-icon.svg";
import { mapGetters } from "vuex";

export default {
  computed: {
    ...mapGetters({
      stats: "stats/data",
    }),
    list() {
      return [
        {
          img: price,
          label: "GATE Price",
          value: this.stats.tokenPrice,
          unit: "$",
          headerClass: "bg-primary",
        },
        {
          img: supply,
          label: "Circulating Supply",
          value: this.stats.totalSupply,
          unit: "GATE",
          headerClass: "bg-secondary",
        },
        {
          img: staked,
          label: "Total Staked",
          value: this.stats.totalStaked,
          unit: "GATE",
          headerClass: "bg-orange",
        },
        {
          img: pool,
          label: "Remaining Community Pool",
          value: this.stats.remainingPool,
          unit: "GATE",
          headerClass: "bg-light",
        },
      ];
    },
  },
};
