<template>
  <section class="section">
    <div class="terms-title">
      <div class="container">
        <div
          class="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center"
        >
          <h1 class="top-block-title">Cookie Policy</h1>
          <p class="top-block-text m-0 mb-lg-0 pl-lg-3 mr-lg-5">
            Last Updated: 19th October 2021.
          </p>
        </div>
      </div>
    </div>
    <pages :items="cookie" :items-content="cookieContent" />
  </section>
</template>

<script>
export default {
  data() {
    return {
      cookie: this.$t("cookie.description"),
      cookieContent: this.$t("cookie.content"),
    };
  },
};
</script>