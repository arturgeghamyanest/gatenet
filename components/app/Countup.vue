<template>
  <span class="cursor-pointer" @click="$emit('click')">
    {{ label }}
    <i-count-up
      v-if="newValue && isFinite(newValue)"
      :start-val="oldValue"
      :end-val="newValue"
      :options="{ decimalPlaces, separator: ',', decimal: '.' }"
    />
    <span v-else>{{ isFinite(newValue) ? newValue : "∞" }}</span>
    {{ unit }}
  </span>
</template>

<script>
import BigNumber from "bignumber.js";


export default {
  props: {
    value: {
      type: [Number, BigNumber],
      default: () => null,
    },
    decimals: {
      type: Number,
      default: () => NaN,
    },
    label: {
      type: String,
      default: () => "",
    },
    unit: {
      type: String,
      default: () => "",
    },
  },

  data() {
    return {
      oldValue: 0,
      newValue: this.value.toNumber ? this.value.toNumber() : (this.value || 0),
    };
  },

  computed: {
    decimalPlaces() {
      if (!isNaN(this.decimals)) {
        return this.decimals;
      }
      if (this.newValue < 1) {
        return 8;
      } else if (this.newValue <= 10) {
        return 4;
      } else if (this.newValue < 1000) {
        return 2;
      }
      return 0;
    },
  },

  watch: {
    value(to, from) {
      this.oldValue = from.toNumber ? from.toNumber() : Number(from);
      this.newValue = to.toNumber ? to.toNumber() : Number(to);
    },
  },
};
</script>
