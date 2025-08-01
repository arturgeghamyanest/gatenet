<template>
  <popups-wrapper title="Connect to Wallet" name="unlock">
    <div slot-scope="popup" class="px-2 pb-1 unlock">
      <div class="mb-3">
        <a
          v-if="!hasInjectedProvider && $device.isDesktop"
          type="button"
          class="btn h-auto btn-unlock shadow-none border-0 w-100 mb-2"
          href="https://metamask.io/"
          target="_blank"
        >
          <div class="bg-body-bg px-1">
            <div
              class="
                d-flex
                justify-content-between
                align-items-center
                p-4
                w-100
                h-100
              "
            >
              <p class="mb-0 fw-normal">Install Or Open MetaMask</p>
              <img
                src="@/assets/images/wallets/metamask.svg"
                class="provider-icon rounded-circle"
              />
            </div>
          </div>
        </a>

        <button
          v-else-if="!hasInjectedProvider && $device.isMobileOrTablet"
          type="button"
          @click="mobileMetaMaskConnect"
          class="btn h-auto btn-unlock shadow-none border-0 w-100 mb-2"
        >
          <div class="bg-body-bg px-1">
            <div
              class="
                d-flex
                justify-content-between
                align-items-center
                p-4
                w-100
                h-100
              "
            >
              <p class="mb-0 fw-normal">Install Or Open MetaMask</p>
              <img
                src="@/assets/images/wallets/metamask.svg"
                class="provider-icon rounded-circle"
              />
            </div>
          </div>
        </button>

        <button
          v-for="(provider, index) of providers"
          :key="index"
          type="button"
          @click="handleConnect(index, popup.close)"
          class="btn h-auto btn-unlock shadow-none border-0 w-100 mb-2"
        >
          <div class="bg-body-bg px-1">
            <div
              class="
                d-flex
                justify-content-between
                align-items-center
                p-4
                w-100
                h-100
              "
            >
              <p class="mb-0 fw-normal">
                {{ provider.title }}
              </p>
              <img :src="provider.img" class="provider-icon rounded-circle" />
            </div>
          </div>
        </button>
      </div>
    </div>
  </popups-wrapper>
</template>

<script>
import { mapActions } from "vuex";
import { PROVIDERS } from "~/constants";

export default {
  name: "unlock",

  data() {
    return {
      selectedProviderIndex: null,
    };
  },

  computed: {
    providers() {
      return PROVIDERS.filter((provider) => {
        if (provider.isInstalled && !provider.isInstalled()) {
          return false;
        }
        return (
          provider.providerName !== "injected" ||
          window.ethereum?.[provider.indetifier]
        );
      });
    },
    hasInjectedProvider() {
      return !!this.providers.filter(
        ({ providerName }) => providerName === "injected"
      ).length;
    },
  },

  methods: {
    ...mapActions({
      login: "auth/login",
    }),

    mobileMetaMaskConnect() {
      // Android
      if (this.$device.isAndroid) {
        window.location.replace(
          `intent://${location.host}#Intent;scheme=https;package=io.metamask;end`
        );
      }
      // IOS
      if (this.$device.isIos) {
        window.location.replace(
          "https://apps.apple.com/us/app/metamask/id1438144202"
        );
      }
    },

    async handleConnect(index, close) {
      this.selectedProviderIndex = index;
      const { providerName } = this.providers[index];
      try {
        await this.$localForage.setItem("provider", providerName);
        await this.$setWeb3Provider(providerName);
        await this.login();
        close();
      } catch (err) {
        this.selectedProviderIndex = null;
        console.error(err);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.modal-body .card-body {
  border: none;
}

.unlock {
  margin-top: -18px;
}

.btn {
  &-unlock,
  & div {
    border-radius: 46px;
  }

  &-unlock {
    padding: 1px;

    &:hover {
      background-image: $primary-gradient;
    }
  }
}
</style>
