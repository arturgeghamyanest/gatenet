<template>
  <div>
    <div class="card text-center border-0 position-relative bg-body-bg">
      <div
        class="card-header text-center p-0 overflow-hidden bg-opacity-20"
        :class="card.headerColor"
      >
        <img :src="card.bgImg" class="card-header-bg w-100" />
        <img :src="card.img" class="m-auto card-header-logo" />
      </div>
      <div class="card-body">
        <p class="card-price fw-bolder">
          {{ card.usd }}
          <app-countup :value="card.price" v-if="address" />
          <span v-else>--</span>
          {{ card.value }}
        </p>
        <p class="card-text mt-n1 mt-md-0 op-60">{{ card.name }}</p>
      </div>
    </div>
    <div class="text-center btn-stake" v-if="card.hasButton && address">
      <web3-button
        v-if="card.isWeb3Button"
        :callback="claimRewards"
        class="btn btn-gradient-primary border-0 h-56 rounded-pill"
        :isDisabled="pendingReward == 0"
      >
        Claim all Rewards
      </web3-button>
      <button
        v-else
        @click="$nuxt.$emit('popups.stake.open', 'stake')"
        class="btn btn-gradient-primary border-0 h-56 rounded-pill"
      >
        <span class="bg-body-bg h-100 d-block rounded-pill p-10 px-0">
          <span class="text-gradient-primary translate-middle-y">
            Manage Stake
          </span>
        </span>
      </button>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
  props: {
    card: {
      type: Object,
      required: true,
    },
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
      pendingReward: "user/staking/pendingReward",
    }),
  },
  methods: {
    ...mapActions({
      claimRewards: "user/staking/claim",
    }),
  },
};
</script>

<style lang="scss" scoped>
@import "@/assets/scss/components/portfolio-card.scss";
.btn {
  &-gradient {
    &-primary {
      &:last-child {
        padding: 1px;
      }
    }
  }
}
</style>
