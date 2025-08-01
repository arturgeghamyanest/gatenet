<template>
  <header class="header">
    <nav class="navbar navbar-expand-md">
      <div class="container px-sm-3 px-0">
        <div class="d-flex justify-content-between w-100">
          <nuxt-link to="/" class="navbar-brand m-0 h1 p-0">
            <img
              src="@/assets/images/icons/logo.svg"
              class="d-none d-lg-block"
            />
            <img
              src="@/assets/images/icons/mobile-logo.svg"
              class="d-block d-lg-none"
            />
          </nuxt-link>

          <web3-connection-placeholder>
            <p slot-scope="app" class="mb-0 text-white">
              {{ app.address.slice(0, 6) }}....{{ app.address.slice(-4) }}
            </p>
          </web3-connection-placeholder>
        </div>
      </div>
    </nav>
  </header>
</template>
<script>
import { mapGetters } from "vuex";

export default {
  computed: {
    ...mapGetters({
      transactions: "transactions/all",
    }),
  },
};
</script>
<style lang="scss" scoped>
@import "@/assets/scss/components/header.scss";
</style>
