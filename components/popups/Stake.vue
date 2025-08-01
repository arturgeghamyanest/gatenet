<template>
  <div class="modal" :class="{ show }" @click.self="close">
    <div class="modal-dialog modal-dialog-centered vh-100 my-0 mx-auto">
      <div
        class="modal-content border-0 px-1 px-sm-4 pt-4 pt-sm-3 pb-4 bg-body"
      >
        <div
          class="
            modal-header
            position-relative
            justify-content-center
            border-0
            pb-0
            pt-0
          "
        >
          <div class="modal-header-bg p-6 rounded-9">
            <div class="d-flex justify-content-center align-content-center">
              <button
                v-for="(btn, key) of buttons"
                :key="key"
                class="w-120 btn-text fw-bolder border-0 rounded-pill"
                :class="[
                  (isStake && btn === 'Stake') ||
                  (isUnstake && btn === 'Unstake')
                    ? 'active text-white'
                    : btn === 'Stake'
                    ? 'me-2 bg-transparent'
                    : btn === 'Unstake'
                    ? 'ms-1 bg-transparent'
                    : '',
                ]"
                @click="
                  btn === 'Stake'
                    ? $nuxt.$emit('popups.stake.open', 'stake')
                    : $nuxt.$emit('popups.stake.open', 'unstake')
                "
              >
                {{ btn }}
              </button>
            </div>
          </div>

          <button
            type="button"
            class="position-absolute p-0 border-0 btn-close-custom"
            @click="close"
          >
            <img src="@/assets/images/icons/close-small.svg" />
          </button>
        </div>

        <div class="modal-body px-4 px-sm-5 py-0">
          <div v-if="isStake">
            <web3-form
              :callback="() => deposit({ stakeAmount, isAutoCompounding })"
              :isDisabled="
                Number(stakeAmount) < Number(stats.minStakingAmount) || !checked
              "
            >
              <div class="p-3 mb-5">
                <p class="mb-0">
                  Staked tokens will be locked for 30 days. After the lock
                  period the tokens can be unstaked.
                </p>
              </div>
              <div>
                <div class="mb-33 px-1 px-sm-3">
                  <app-input
                    id="stake"
                    :placeholder="placeholderText"
                    v-model="stakeAmount"
                    :max="balanceOf('GATE')"
                    :required="true"
                    :disabled="gateAllowance.isZero()"
                  >
                    <span slot="label-left" class="form-label op-70">
                      Min Amount: {{ stats.minStakingAmount }} GATE
                    </span>
                    <label slot="label-right" class="form-label op-70 label">
                      <app-countup
                        label="Balance:"
                        :value="balanceOf('GATE')"
                      />
                    </label>
                  </app-input>
                  <div class="form-check mt-2">
                    <input
                      class="form-check-input border-primary"
                      type="checkbox"
                      value=""
                      v-model="checked"
                      id="stakeCheck"
                    />
                    <label
                      class="form-check-label op-70 small"
                      for="stakeCheck"
                    >
                      Acknowledge you accept the Terms and Conditions and have
                      read the Risk Factors page.
                    </label>
                  </div>
                  <div>
                    <div class="form-check form-switch my-4 mx-auto">
                      <input
                        v-model="isAutoCompounding"
                        class="form-check-input mx-auto"
                        type="checkbox"
                        id="auto-compounding-switcher"
                        :checked="isAutoCompounding"
                      />
                      <label
                        class="form-check-label"
                        for="auto-compounding-switcher"
                      >
                        Enable Auto-Compounding
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div class="text-center">
                <web3-button
                  v-if="gateAllowance.isZero()"
                  :callback="unlockGate"
                  :isDisabled="!checked"
                  class="
                    btn btn-gradient-primary btn-unstake
                    mb-3
                    py-3
                    fw-bolder
                    fs-6
                    rounded-6
                    border-0
                  "
                >
                  Unlock GATE
                </web3-button>

                <button
                  v-else
                  type="submit"
                  class="
                    btn-gradient-primary btn-stake
                    mb-3
                    fw-bolder
                    rounded-pill
                    border-0
                    text-white
                  "
                  :disabled="
                    Number(stakeAmount) < Number(stats.minStakingAmount) ||
                    !checked
                  "
                >
                  Stake
                </button>
                <p class="mb-0 text">Get GATE Token</p>
              </div>
            </web3-form>
          </div>

          <div v-if="isUnstake">
            <div
              class="
                d-flex
                justify-content-between
                align-items-start
                bg-transparent-1
                p-3
              "
            >
              <!-- <InfoIcon class="icon" /> -->
              <p class="mb-0">Are you sure you wish to unstake your tokens?</p>
            </div>
            <div v-if="totalStaked != 0" class="table-responsive mb-4 pe-1">
              <table class="table">
                <thead>
                  <tr>
                    <th scope="col" class="ps-lg-4">
                      <span class="op-70 small">Token</span>
                    </th>
                    <th scope="col">
                      <span class="op-70 small"> Amount </span>
                    </th>
                    <th scope="col"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(stake, index) in stakes" :key="index">
                    <td class="fw-bold ps-lg-4" v-if="stake.amount != 0">
                      <Logo class="me-3 w-15 h-auto" />GATE
                    </td>
                    <td class="fw-bold" v-if="stake.amount != 0">
                      {{ stake.amount.div("1e18") }}
                    </td>
                    <td class="pe-3" v-if="stake.amount != 0">
                      <web3-button
                        class="btn btn-secondary rounded-pill px-4 py-1"
                        :callback="
                          () =>
                            unstake({
                              amount: stake.amount.div(1e18),
                              index: index,
                            })
                        "
                        :isDisabled="stake.isLocked"
                      >
                        Unstake
                      </web3-button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="text-center">
              <web3-button
                type="submit"
                class="
                  btn-gradient-primary btn-stake
                  mb-3
                  fw-bolder
                  rounded-pill
                  border-0
                  text-white
                "
                :isDisabled="totalUnstakeable == 0"
                :callback="() => unstakeAll()"
              >
                Unstake All
              </web3-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Logo from "@/assets/images/icons/mobile-logo.svg?inline";
import { mapActions, mapGetters } from "vuex";
import PopupsBase from "./_Base";

export default {
  extends: PopupsBase,

  props: {
    tab: {
      type: String,
      required: true,
    },
  },

  components: {
    Logo,
  },

  data() {
    return {
      checked: false,
      isAutoCompounding: false,
      stakeAmount: null,
      name: "stake",
      buttons: ["Stake", "Unstake"],
    };
  },

  computed: {
    ...mapGetters({
      balanceOf: "user/assets/balanceOf",
      allowance: "user/assets/allowance",
      totalStaked: "user/staking/totalStaked",
      totalUnstakeable: "user/staking/totalUnstakeable",
      stakes: "user/staking/stakes",
      stats: "stats/data",
    }),

    isStake() {
      return this.tab === "stake";
    },

    isUnstake() {
      return this.tab === "unstake";
    },

    gateAllowance() {
      return this.allowance(
        this.$contracts.tokens.GATE.options.address,
        !this.isAutoCompounding
          ? this.$contracts.staking.options.address
          : this.$contracts.compound.options.address
      );
    },

    placeholderText() {
      return this.gateAllowance.isZero()
        ? "Unlock GATE in order to stake"
        : "Amount";
    },
  },

  watch: {
    show(to) {
      if (!to) {
        this.resetData();
      }
    },
  },

  methods: {
    ...mapActions({
      deposit: "user/staking/deposit",
      approve: "user/assets/approve",
      unstake: "user/staking/unstake",
      unstakeAll: "user/staking/unstakeAll",
    }),

    resetData() {
      this.stakeAmount = null;
      this.checked = false;
    },

    unlockGate() {
      return this.approve({
        token: "GATE",
        spender: !this.isAutoCompounding
          ? this.$contracts.staking._address
          : this.$contracts.compound._address,
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.border {
  border-color: rgba($body-color, 0.3) !important;
  border-radius: 10px;
  min-width: 285px;
}

.table {
  &-thead {
    border-color: rgba($body-color, 0.3) !important;
  }
  &-responsive {
    max-height: 228px;
    &-tr {
      border-color: rgba($body-color, 0.3) !important;
      padding: 13px 16px 13px 24px;
      &:last-child {
        border-bottom: 0 !important;
      }
    }
  }
}
.modal {
  background-color: #06040ea3;

  &-content {
    background: #fff;
    box-shadow: 0 8px 24px rgba(96, 73, 247, 0.08);
    border-radius: 20px;
    min-height: 428px;
  }

  &-header {
    margin-bottom: 24px;
    @include media-breakpoint-up(sm) {
      margin-bottom: 17px;
      margin-top: 8px;
    }
    &-bg {
      background: rgba(197, 80, 228, 0.1);
      border-radius: 79px;
      padding: 6px;

      & > div {
        height: 35px;
      }

      & .active {
        background: linear-gradient(
          93.55deg,
          $primary 5.77%,
          $secondary 132.84%
        );
        &:hover {
          box-shadow: 0 12px 32px -14px $primary;
        }
      }
    }
  }
  &-dialog {
    width: 91%;

    @include media-breakpoint-up(sm) {
      min-width: 512px;
    }
  }

  &-buttons {
    margin-bottom: 42px;
    margin-top: 24px;
    @include media-breakpoint-up(sm) {
      margin-bottom: 35px;
      margin-top: 16px;
    }
  }
  .btn-close-custom {
    right: 15px;
    top: 10px;
    background: transparent;

    @include media-breakpoint-up(sm) {
      right: 0;
      top: 12px;
    }
  }
}

.mb-33 {
  margin-bottom: 33px !important;
}

.w-120 {
  width: 92px;
  @include media-breakpoint-up(sm) {
    width: 120px;
  }
}

.btn {
  min-width: auto;
  &-text {
    color: #df9ff0;
    &:active {
      color: #fff;
      opacity: inherit;
    }
  }

  &-stake {
    width: 240px;
    padding: 11px;
    @include media-breakpoint-up(xl) {
      width: 166px;
    }
  }
}

.text {
  font-size: 12px;
}
.form-switch {
  .form-check-input,
  .form-check-input:checked {
    position: relative;
    cursor: pointer;
    background-color: $light;
    height: 24px;
    width: 48px;
    box-shadow: none;
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3.5' fill='white' /%3e%3c/svg%3e");
    border: none;
    &::after {
      content: "OFF";
      position: absolute;
      right: 6px;
      top: 6px;
      font-size: 8px;
      color: #0b1347;
    }
  }
  .form-check-input:checked {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3.5' fill='white' /%3e%3c/svg%3e"),
      $primary-gradient;
    &::after {
      content: "ON";
      left: 6px;
    }
  }
  .form-check-label {
    line-height: 26px;
    margin-left: 12px;
    color: $body-color;
    font-size: 12px;
  }
}
</style>
