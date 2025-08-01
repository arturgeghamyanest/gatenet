import ALL_STAKINGS_QUERY from "@/graphql/staking.gql";
import { mapGetters, mapMutations } from "vuex";

export default {
  computed: {
    ...mapGetters({
      address: "auth/address",
      transactionList: "user/transactionList",
      pollInterval: "user/pollInterval",
    }),
  },
  methods: {
    ...mapMutations({
      setTransuctionList: "user/SET_TRANSUCTION_LIST",
      setPollInterval: "user/SET_POLLIINTERVAL",
      clearTransuctionList: "user/CLEAR_TRANSUCTION_LIST",
    }),
    setTransuctionHistory() {
      const intervalId = setInterval(() => {
        this.clearTransuctionList();
        if (this.stakings) {
          clearInterval(intervalId);

          this.stakings.sort(function (a, b) {
            return b.time - a.time;
          });
          for (const stk of this.stakings) {
            const listItem = {
              id: "",
              name: "",
              time: "",
              number: 0,
              status: "Approved",
              date: "",
            };
            listItem.id = stk.id;
            listItem.name = stk.txName || 'Deposit';
            listItem.time = new Date(stk.time * 1000).toLocaleTimeString();
            listItem.number = parseInt(this.$web3().utils.fromWei(stk.amount));
            let t = 0;
            listItem.date = new Date(stk.time * 1000)
              .toLocaleString("en-GB", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
              .replace(/ /g, (match) => (++t === 2 ? ", " : match));
            this.setTransuctionList(listItem);
          }
        }
      }, 1000);
    },
  },
  apollo: {
    stakings: {
      query: ALL_STAKINGS_QUERY,
      variables() {
        return {
          user: this.address,
          sender: this.address,
        };
      },
      prefetch: true,
      pollInterval() {
        return -1;
      },
      update(data) {
        let resultData = [...data.stakings, ...data.compoundDeposits];
        return resultData;
      },
    },
    
  },
};
