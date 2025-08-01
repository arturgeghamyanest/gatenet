<template>
  <div class="card text-center mb-5">
    <div class="card-header bg-opacity-20 text-center" :class="headerClass">
      <img :src="img" class="m-auto" />
    </div>
    <div class="card-body">
      <p class="card-title op-60">{{ label }}</p>
      <p class="card-price fw-bolder">
        <span v-if="unit === '$'">{{ unit }}</span>
        <app-countup :value="value" />
        <span v-if="unit !== '$'">{{ unit }}</span>
      </p>
    </div>
  </div>
</template>

<script>
import BigNumber from "bignumber.js";

export default {
  props: {
    label: {
      type: String,
      required: true,
    },
    value: {
      type: [BigNumber, Number],
      required: true,
    },
    img: {
      type: String,
      required: true,
    },
    unit: {
      type: String,
      required: true,
    },
    headerClass: {
      type: String,
      default: () => "bg-primary",
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/assets/scss/components/dashboard-card.scss";
</style>
