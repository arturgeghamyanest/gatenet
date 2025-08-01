<template>
  <footer class="footer">
    <div class="container">
      <div class="d-flex flex-xl-row flex-column">
        <div class="text-center footer-logo">
          <nuxt-link to="/" class="navbar-brand m-0 p-0">
            <Logo />
          </nuxt-link>
        </div>
        <div class="footer-section px-0 px-xl-5">
          <ul
            class="
              d-flex
              flex-xl-row flex-column
              justify-content-around
              text-center
              footer-section-list
              p-0
            "
          >
            <li class="my-2 mb-xl-3 mb-5">
              <nuxt-link to="/privacy" class="footer-section-text text-white op-70">
                Privacy Policy
              </nuxt-link>
            </li>
            <li class="my-2 mb-xl-3 mb-5">
              <nuxt-link to="/cookie" class="footer-section-text text-white op-70">
                Cookie Policy
              </nuxt-link>
            </li>
            <li class="my-2 mb-xl-3 mb-5">
              <nuxt-link to="/terms" class="footer-section-text text-white op-70">
                Terms & Conditions
              </nuxt-link>
            </li>
            <li class="my-2 me-0 me-xl-5 mb-xl-3 mb-5">
              <nuxt-link to="/disclaimer" class="footer-section-text text-white op-70">
                Disclaimer
              </nuxt-link>
            </li>
          </ul>
          <div class="d-flex justify-content-center footer-copyright">
            <p class="me-0 me-xl-5 text-white op-40 mb-0">
              Copyright © 2021 GATENET. All rights reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
<script>
import Logo from "@/assets/images/icons/footer-logo.svg?inline";

export default {
  components: {
    Logo,
  },
};
</script>
<style lang="scss" scoped>
@import "@/assets/scss/components/footer.scss";
</style>
