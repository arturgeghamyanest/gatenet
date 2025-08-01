<template>
  <button @click.prevent="submit" type="button" :disabled="isDisabled">
    <slot />
  </button>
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
      transactions: "transactions/all",
    }),
  },
  methods: {
    async submit() {
      if (!this.isDisabled) {
        try {
          this.$nuxt.$emit("popups.transaction.open");
          await this.callback();
          this.$emit("success");
          this.setTransuctionHistory();
        } catch (e) {
          console.error(e);
          this.$nuxt.$emit("popups.transaction.error", e);
        }
      }
    },
  },
};
</script>
