<template>
  <templates-jumbotron title="Portfolio">
    <div class="px-3 px-md-0 mt-5 pt-3 pt-md-1">
      <div class="row">
        <div
          class="col-xxl-3 col-lg-6"
          v-for="(card, index) in cards"
          :key="index"
        >
          <app-portfolio-card :card="card" />
        </div>
        <web3-connection-placeholder class="text-center" />
      </div>
    </div>
  </templates-jumbotron>
</template>
<script>
import portfolio from "~/mixins/portfolio.js";

export default {
  mixins: [portfolio],
};
</script>

<style lang="scss" scoped>
@import "@/assets/scss/components/portfolio.scss";
</style>
