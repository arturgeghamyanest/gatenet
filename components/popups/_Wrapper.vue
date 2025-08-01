<template>
  <div class="modal" :class="{ show }" @click.self="close">
    <div class="modal-dialog modal-dialog-centered mx-auto">
      <div class="modal-content mx-auto bg-body-bg">
        <div v-if="title" class="modal-header">
          <h5 class="modal-title w-100 text-center pt-3">
            {{ title }}
          </h5>
          <button
            type="button"
            class="position-absolute btn-close"
            @click="close"
          >
            <img src="~/assets/images/icons/close-small.svg" />
          </button>
        </div>
        <div class="modal-body">
          <slot :close="close" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import PopupsBase from "./_Base";

export default {
  extends: PopupsBase,
  props: {
    closable: {
      type: Boolean,
      default: true,
    },
    name: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: null,
    },
  },
};
</script>
