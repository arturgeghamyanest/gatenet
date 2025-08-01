<template>
  <tr class="table-text text-center">
    <td
      v-for="(item, name, key) of historyList"
      :key="key"
      class="table-text-info text-nowrap"
    >
      <span :class="{ 'text-success': name === 'status' }">
        {{ item }}
      </span>
    </td>
  </tr>
</template>
<script>
export default {
  props: {
    name: {
      type: String,
    },
    time: {
      type: String,
    },
    number: {
      type: Number,
    },
    status: {
      type: String,
    },
    date: {
      type: String,
    },
  },

  computed: {
    historyList() {
      return {
        name: this.name,
        time: this.time,
        number: this.number,
        status: this.status,
        date: this.date,
      };
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/assets/scss/components/table.scss";
</style>
