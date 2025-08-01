<template>
  <div class="modal" :class="{ show }" @click.self="close">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content mx-auto bg-body">
        <div
          class="
            modal-header
            position-relative
            justify-content-center
            border-0
            pb-0
            mb-2
            pt-4
          "
        >
          <p class="modal-title">{{ title }}</p>
          <button
            type="button"
            class="position-absolute btn-close"
            @click="close"
          >
            <CloseIcon />
          </button>
        </div>
        <div class="modal-body px-4 pb-3 mb-3 pt-0">
          <div class="text-center">
            <p class="mb-0 op-70">{{ text }}</p>
            <!-- <div v-if="isConfirmed || error" class="mt-n1">
              <button
                type="button"
                class="btn btn-gradient-primary mt-4"
                @click="close"
              >
                Okay
              </button>
            </div> -->

            <div class="mt-5">
              <img v-if="error" src="~/assets/images/icons/fail.svg" alt="" />
              <img
                v-else-if="isConfirmed"
                src="~/assets/images/icons/confirm.svg"
                alt=""
              />
              <LoadingIcon v-else class="loading-icon" />
            </div>
            <button
              @click.self="close"
              v-if="error || isConfirmed"
              class="
                btn btn-gradient-primary
                border-0
                modal-button
                rounded-pill
              "
            >
              {{ textButton }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import PopupsBase from "./_Base";
import LoadingIcon from "~/assets/images/icons/load.svg?inline";
import CloseIcon from "~/assets/images/icons/close-small.svg?inline";

export default {
  components: {
    CloseIcon,
    LoadingIcon,
  },
  extends: PopupsBase,
  data() {
    return {
      name: "transaction",
      txhash: null,
      error: null,
    };
  },
  computed: {
    ...mapGetters({
      transactions: "transactions/all",
    }),
    isConfirmed() {
      return (
        this.txhash && this.transactions[this.txhash]?.status === "CONFIRMED"
      );
    },
    text() {
      if (this.error) {
        return "Please try again later";
      }
      return this.isConfirmed
        ? "Transaction successfully confirmed"
        : this.txhash
        ? "Waiting for the transaction to confirm"
        : "Please confirm the popped-up transaction";
    },
    textButton() {
      return this.error ? "Dismiss" : "Okay";
    },
    title() {
      if (this.error) {
        return "Transaction Failed";
      }

      return this.isConfirmed
        ? "Transaction Confirmed"
        : this.txhash
        ? "Please Wait"
        : "Confirm Transaction";
    },
  },
  watch: {
    transactions(to, from) {
      const tos = Object.keys(to);
      const froms = Object.keys(from);
      const newTxHash = tos.filter((x) => !froms.includes(x))[0];
      if (newTxHash) {
        this.txhash = newTxHash;
        this.show = true;
      }
    },
    isConfirmed(from) {
      if (from) {
        this.$nuxt.$emit("popups.stake.close", "stake");
        this.show = true;
      }
    },
  },
  mounted() {
    this.registerEvent("error", (e) => {
      this.error = e;
      this.show = true;
    });
  },
  methods: {
    close() {
      this.error = null;
      this.txhash = null;
      this.show = false;
    },
  },
};
</script>
