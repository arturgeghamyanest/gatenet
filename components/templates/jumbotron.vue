<template>
  <div class="section" :class="{ 'section-closed': !hide }">
    <app-hide
      :smallHeading="smallHeading"
      :title="title"
      @isHiden="hide = $event"
    />
    <transition name="fade">
      <div v-if="!hide">
        <slot />
      </div>
    </transition>
  </div>
</template>
<script>
export default {
  props: {
    title: {
      type: String,
      default: () => "",
    },

    smallHeading: {
      type: Boolean,
      default: () => false,
    },
  },
  data() {
    return {
      hide: false,
    };
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: 0.5s !important;
  overflow: hidden;
  max-height: 1000px;
}
.fade-enter, .fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
  max-height: 0;
  overflow: hidden;
}

/* .section {
  transition: opacity 0.5s !important;
} */

/* .slide-enter-to,
.slide-leave {
  max-height: 100px;
  overflow: hidden;
}

.slide-enter,
.slide-leave-to {
  overflow: hidden;
  max-height: 0;
} */
</style>
