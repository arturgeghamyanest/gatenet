import { mapGetters, mapActions } from "vuex";

export default {
  computed: {
    ...mapGetters({
      stats: "stats/data",
    }),
  },

  data() {
    return {
      statsTimer: null,
    };
  },

  methods: {
    ...mapActions({
      _loadStatsData: "stats/load",
    }),

    async __loadStatsData() {
      await this._loadStatsData();

      clearTimeout(this.statsTimer);

      this.statsTimer = setTimeout(this.__loadStatsData, 5000);
    },
  },

  watch: {
    address(to) {
      if (to) {
        this.__loadStatsData();
      }
    },
  },

  mounted() {
    this.__loadStatsData();
  },

  destroyed() {
    clearTimeout(this.statsTimer);
  },
};
