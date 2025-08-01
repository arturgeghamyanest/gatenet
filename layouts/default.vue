<template>
  <div id="app">
    <app-header />
    <nuxt />
    <popups-unlock />
    <popups-stake :tab="stake" />
    <popups-transaction />
    <popups-unsupported-network />
    <app-footer />
  </div>
</template>
<script>
export default {
  data() {
    return {
      stake: "",
    };
  },

  created() {
    this.$nuxt.$on("popups.stake.open", (stake) => {
      if (stake === "stake") {
        this.stake = "stake";
      } else if (stake === "unstake") {
        this.stake = "unstake";
      }
    });

    this.$nuxt.$on("sidebar.open", () => {
      this.isSidebarOpen = true;
    });

    this.$nuxt.$on("popups.transaction.open", (isConfirmed) => {
      this.isConfirmed = isConfirmed;
    });
  },
};
</script>
