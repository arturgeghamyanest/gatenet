<template>
  <main>
    <app-sidebar :activeItem="activeItem" />
    <div class="container px-0 mt-n4 mt-lg-0">
      <app-dashboard id="dashboard" />
      <app-portfolio id="portfolio" />
      <app-transaction-history id="transaction" />
    </div>
  </main>
</template>

<script>
import user from "~/mixins/user";
import stats from "~/mixins/stats";
import { mapActions } from "vuex";

export default {
  mixins: [user, stats],
  data() {
    return {
      activeItem: 0,
    };
  },

  mounted() {
    setTimeout(() => {
      if (this.address) {
        this.loadAllowance({
          token: "GATE",
          spender: this.$contracts.staking.options.address,
        });
      }
    }, 1000);

    document
      .getElementById("app")
      .addEventListener("scroll", this.handleScroll);
  },
  destroyed() {
    document
      .getElementById("app")
      .removeEventListener("scroll", this.handleScroll);
  },
  watch: {
    address(to) {
      if (to) {
        this.loadAllowance({
          token: "GATE",
          spender: this.$contracts.staking.options.address,
        });
      }
    },
  },
  methods: {
    ...mapActions({
      loadAllowance: "user/assets/loadAllowance",
    }),

    handleScroll(event) {
      let ids = ["dashboard", "portfolio", "transaction"];

      ids.forEach((id, index) => {
        let element = document.getElementById(id),
          x = Math.abs(element.offsetTop - event.target.scrollTop + 100);
        if (x < element.offsetHeight) {
          this.activeItem = index;
        }
      });
    },
  },
};
</script>
