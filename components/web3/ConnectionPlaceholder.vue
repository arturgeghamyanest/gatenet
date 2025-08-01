<template>
  <component :is="tag" :class="classes">
    <slot v-if="address" :address="address" />
    <slot v-else-if="$slots.connect" name="connect" />
    <button
      v-else
      class="btn btn-gradient-primary btn-unlock mt-lg-0 mt-n1 w-auto"
      @click="$nuxt.$emit('popups.unlock.open')"
    >
      Connect to Wallet
    </button>
  </component>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  props: {
    classes: {
      type: [Array, String, Object],
      default: () => [],
    },
    tag: {
      type: String,
      default: "div",
    },
  },
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },
};
</script>
<style lang="scss" scoped>
.btn-unlock {
  border-radius: $border-radius-pill;
  font-size: $font-size-base;
  padding: 9px 17px;
  line-height: 28px;

  @include media-breakpoint-up(md) {
    font-size: $font-size-sm;
    padding: 13px 39px;
  }
}
</style>
