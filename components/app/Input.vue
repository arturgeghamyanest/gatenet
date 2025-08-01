<template>
  <fieldset>
    <label
      v-if="$slots['label-left'] || $slots['label-right']"
      :for="id"
      class="d-flex mb-2 form-label"
      :class="labelClass"
    >
      <slot name="label-left" />
      <slot name="label-right" />
    </label>

    <!-- :class="{ groupClass, 'border-grey-opacity': !focused }" -->
    <div class="input-group rounded-10 bg-body-color bg-opacity-7">
      <slot name="prepend" />

      <!-- v-click-outside="inputOutsideClick"
      @focus="focused = true"  -->
      <input
        :disabled="disabled"
        :id="id"
        :value="inputValue"
        autocomplete="off"
        :required="required"
        :placeholder="placeholder"
        :class="inputClass"
        type="text"
        pattern="^-?\d*\.?\d*$"
        class="form-control border-0 ps-3 bg-transparent"
        @input="onInput"
      />
      <button
        v-if="max"
        type="button"
        class="border-0 btn-secondary my-2 me-2 btn-max-deposit rounded-pill"
        :disabled="
          max.isEqualTo(0) || (!!value && value.isEqualTo(max)) || disabled
        "
        @click="$emit('input', max)"
      >
        MAX
      </button>
    </div>
  </fieldset>
</template>

<script>
import Bignumber from "bignumber.js";

export default {
  props: {
    id: {
      type: String,
      default: "",
    },
    value: {
      type: Bignumber,
      default: () => null,
    },
    groupClass: {
      type: [String, Array, Object],
      default: () => "",
    },
    inputClass: {
      type: [String, Array, Object],
      default: () => "",
    },
    placeholder: {
      type: String,
      default: () => "",
    },
    max: {
      type: Bignumber,
      default: () => new Bignumber(0),
    },
    disabled: {
      type: Boolean,
      dafault: () => false,
    },
    required: {
      type: Boolean,
      dafault: () => false,
    },
  },
  data() {
    return {
      //   focused: false,
      inputValue: this.value,
    };
  },
  computed: {
    labelClass() {
      if (this.$slots["label-left"]) {
        return "justify-content-between";
      }
      if (this.$slots["label-right"]) {
        return "justify-content-end";
      }
      return "";
    },
  },
  watch: {
    value(to) {
      this.inputValue = to;
    },
    max(to) {
      if (to.isLessThan(this.inputValue)) {
        this.inputValue = to.toString();
      }
    },
  },
  methods: {
    onInput(e) {
      const parts = e.target.value.split(".");

      if (parts.length === 2 && (parts[1].match(/[0]+$/) || !parts[1].length)) {
        this.inputValue = e.target.value;
        return;
      }
      const value = new Bignumber(e.target.value);
      if (value.isNaN()) {
        this.$emit("input", null);
        return;
      }
      this.$emit("input", Bignumber.minimum(value, this.max));
    },
  },
};
</script>

<style lang="scss" scoped>
.form-label {
  font-size: 12px;
  letter-spacing: -0.02em;
  margin-bottom: 0;
  font-weight: 500;
}

.btn-max-deposit {
  font-size: $font-size-base;
  line-height: 18px;
  letter-spacing: -0.02em;
  padding: 5px 17px;
  background: #6049f7;
}

.input-group {
  background: rgba($dark, 0.04);
  border-radius: 30px;
}
.form-control {
  background: transparent;
  &::placeholder {
    opacity: 0.7 !important;
    color: $body-color;
  }
}
</style>
