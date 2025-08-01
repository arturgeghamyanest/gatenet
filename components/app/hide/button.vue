<template>
  <button
    class="
      btn
      mb-0
      btn-hide
      bg-body-bg
      ps-3
      pe-lg-3 pe-2
      d-flex
      align-items-center
      py-2
      h-auto
    "
    @click="$emit('hide-show')"
  >
    <span class="mr-lg-0">{{ buttonName }}</span>
    <slot name="icon" />
  </button>
</template>

<script>
export default {
  props: {
    buttonName: {
      type: String,
      required: true,
    },
  },
};
</script>

<style lang="scss">
.btn {
  &-hide {
    border-radius: 20px;
    &:hover {
      box-shadow: 0 2px 16px rgba($secondary, 0.24);
      & path {
        stroke-opacity: 1;
      }
      & g {
        opacity: 1;
      }
    }

    &:active {
      box-shadow: unset;
    }

    & span {
      margin-right: 18px;
    }
  }
}
</style>