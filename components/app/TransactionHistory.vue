<template>
  <templates-jumbotron :small-heading="true" title="My Transaction History">
    <div class="reward-history table-responsive pb-1 pe-1">
      <table class="table mb-0">
        <thead>
          <tr class="reward-history-title">
            <th
              v-for="(heading, key) of tableHeadings"
              :key="key"
              class="reward-title text-center text-nowrap fw-normal text-white"
              scope="col"
            >
              {{ heading }}
            </th>
          </tr>
        </thead>
        <tbody>
          <app-table
            v-for="(item, idx) in transactionList"
            :key="idx"
            :name="item.name"
            :time="item.time"
            :number="item.number"
            :status="item.status"
            :date="item.date"
          />
        </tbody>
      </table>
    </div>

  </templates-jumbotron>
</template>

<script>
import transuctionHistory from '@/mixins/transuctionHistoryGraphql';

export default {
  mixins: [transuctionHistory],
  watch: {
    address(adr) {
      if (adr) {
        this.setTransuctionHistory()
      }
    },
  },
  mounted() {
    if(this.address) {
      this.setTransuctionHistory()
    }

  },
  data: () => {
    return {
      tableHeadings: [
        "Transaction Type",
        "Time (UTC+04:00)",
        "Number of GATE",
        "Status",
        "Date",
      ],
    };
  },
};
</script>
<style lang="scss" scoped>
@import "@/assets/scss/components/transaction-history.scss";
</style>
