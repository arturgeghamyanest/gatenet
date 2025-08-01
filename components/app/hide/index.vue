<template>
  <div
    class="d-flex justify-content-between align-items-center px-3 px-md-0"
    
  >
    <p class="mb-0 section-title" :class="{ 'small-text': smallHeading }">
      {{ title }}
    </p>
    <template v-if="toggle">
      <app-hide-button button-name="Show" @hide-show="toggler">
        <ShowIcon slot="icon" class="hide-icon" />
      </app-hide-button>
    </template>
    <template v-else>
      <app-hide-button button-name="Hide" @hide-show="toggler">
        <HideIcon slot="icon" class="hide-icon" />
      </app-hide-button>
    </template>
  </div>
</template>

<script>
import HideIcon from "@/components/HideIcon.vue";
import ShowIcon from "@/components/ShowIcon.vue";

export default {
  comments: {
    HideIcon,
    ShowIcon,
  },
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
      toggle: false,
    };
  },

  methods: {
    toggler() {
      this.toggle = !this.toggle;
      this.$emit("isHiden", this.toggle);
    },
  },
};
</script>

<style lang="scss" scoped>
.hide-icon {
  width: 20px;
  height: 20px;
}

.small-text {
  font-size: $font-size-sm;

  @include media-breakpoint-up(md) {
    font-size: $font-size-lg;
  }

  @include media-breakpoint-up(lg) {
    font-size: 32px;
  }
}
</style>
