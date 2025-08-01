<template>
  <div
    class="section-card mb-xxl-0 pt-3"
    :class="{ 'mb-5': sectionIs !== 'staking' }"
  >
    <div
      class="d-flex justify-content-between align-items-center px-3 pt-4 mb-4"
    >
      <p class="mb-0 section-card-title">{{ heading }}</p>
      <v-select
        v-model="selected"
        :options="list"
        :clearable="false"
        :searchable="false"
        label="month"
        class="border-0 position-relative"
      >
        <template slot="option" slot-scope="option">
          <p class="mb-0 text-body bg-opacity-0" :class="`bg-${color}`">
            {{ option.month }}
          </p>
        </template>
        <template slot="selected-option" slot-scope="option" :value="selected">
          <div class="d-flex justify-content-end pe-3 w-100">
            <p class="mb-0 text-body me-3 fw-bold">
              {{ option.month }}
            </p>
            <div class="d-flex arrow-circle">
              <span
                class="rounded-circle border text-center"
                :class="`border-${color}`"
              >
                <span
                  class="border-end border-bottom arrow d-block"
                  :class="`border-${color}`"
                ></span>
              </span>
            </div>
          </div>
        </template>
      </v-select>
    </div>
    <slot></slot>
  </div>
</template>

<script>
import MONTHS from "~/constants/months";

export default {
  props: {
    heading: {
      type: String,
      required: true,
    },
    sectionIs: {
      type: String,
      required: true,
    },
    color: {
      type: String,
      default: "primary",
    },
  },
  data() {
    return {
      list: MONTHS,
      selected: {
        month: "Month",
      },
    };
  },
};
</script>
<style scoped>
.rounded-circle {
  width: 22px;
  height: 22px;
}
.arrow {
  width: 6px;
  height: 6px;
  margin: 5px auto;
  transform: rotate(45deg);
}
.arrow,
.rounded-circle {
  border-width: 1.5px !important;
}
</style>
