<template>
  <div class="modal" :class="{ show }">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content mx-auto bg-body-bg">
        <div
          class="
            modal-header
            position-relative
            justify-content-center
            border-0
            pb-0
          "
        >
          <h5 class="modal-title">Unsupported Network</h5>
        </div>
        <div class="modal-body">
          <div class="text-center">
            <div v-if="!switching" class="mt-n1">
              <p>
                Your current network (chain id: {{ chainId }}) is not
                supported<br />
                Please switch to one of the supported networks:<br />
              </p>
              <button
                v-for="network in supportedNetworks"
                :key="network.chainId"
                class="btn btn-link"
                type="button"
                @click="onSwitchChain(network.chainId)"
              >
                {{ network.name }}
              </button>
            </div>
            <LoadingIcon v-else class="loading-icon" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import LoadingIcon from "@/assets/images/icons/load.svg?inline";

import PopupsBase from "./_Base";

export default {
  components: {
    LoadingIcon,
  },
  extends: PopupsBase,
  data() {
    return {
      switching: false,
      name: "unsupported-network",
    };
  },
  computed: {
    ...mapGetters({
      chainId: "web3/chainId",
      supportedNetworks: "web3/supportedNetworks",
      isSupportedChain: "web3/isSupportedChain",
    }),
  },
  watch: {
    chainId() {
      if (!this.isSupportedChain) {
        this.open();
      } else {
        this.close();
      }
    },
  },
  methods: {
    ...mapActions({
      switchChain: "web3/switchChain",
      loadUserData: "user/staking/load",
    }),
    async onSwitchChain(chainId) {
      try {
        this.switching = true;
        await this.switchChain(chainId);
        this.loadUserData();
        this.close();
      } catch (e) {
        console.error(e);
      } finally {
        this.switching = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.provider-icon {
  height: 35px;
  width: 35px;
}
</style>
