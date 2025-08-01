<template>
  <form @submit.prevent="submit">
    <slot />
  </form>
</template>

<script>
import transuctionHistory from '@/mixins/transuctionHistoryGraphql';
import { mapGetters } from "vuex";

export default {
  props: {
    callback: {
      type: Function,
      required: true,
    },
    isDisabled: {
      type: Boolean,
      default: false,
    },
  },
  mixins: [transuctionHistory],
  computed: {
    ...mapGetters({
      address: "auth/address",
    }),
  },
  methods: {
    async submit() {
      if (this.address && !this.isDisabled) {
        try {
          this.$nuxt.$emit("popups.transaction.open");
          await this.callback();
          this.$emit("success");
          this.setTransuctionHistory();
        } catch (e) {
          this.$nuxt.$emit("popups.transaction.error", e);
        }
      }
    },
  },
};
</script>
