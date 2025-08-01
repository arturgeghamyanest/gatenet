<template>
  <div class="chart-content">
    <line-chart
      v-if="loaded"
      rel="canvas"
      style="width: 100%"
      :chart-data="datacollection"
      :seriesLineColor="seriesLineColor"
    ></line-chart>
  </div>
</template>

<script>
import LineChart from "~/components/app/Chartjs";

export default {
  props: {
    seriesLineColor: {
      type: String,
      required: true,
    },
  },
  components: {
    LineChart,
  },
  data() {
    return {
      loaded: false,
      datacollection: null,
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
      },
    };
  },
  mounted() {
    this.loaded = true;
    this.fillData();
  },
  methods: {
    fillData() {
      this.datacollection = {
        labels: [
          "JUN",
          "FEB",
          "MAR",
          "APR",
          "MAY",
          "JUN",
          "JUL",
          "OGS",
          "SEP",
          "OCT",
          "NOV",
          "DEC",
        ],
        datasets: [
          {
            label: "",
            data: [0, 50, 30, 20, 80, 60, 15, 25, 66, 33, 13, 60],
            backgroundColor: `rgba(${this.seriesLineColor} 0.1)`,
            strokeColor: "#ff6c23",
            borderColor: `rgba(${this.seriesLineColor} 1)`,
            borderWidth: 5,
            hoverBorderWidth: 4,
            pointStyle: "circle",
            pointBorderColor: `rgba(${this.seriesLineColor} 1)`,
            pointRadius: 1,
            pointHoverRadius: 15,
            pointHoverBorderColor: "#fff",
            pointHitRadius: 20,
            pointHoverBackgroundColor: `rgba(${this.seriesLineColor} 1)`,
          },
        ],
      };
    },
  },
};
</script>

<style lang="scss" scope>
.chart-content {
  position: relative;
  height: calc(509px - 100px);
}
#chartjs-tooltip {
  min-width: 357px;
  border-radius: 16px;
  color: #f3f0ff;
  z-index: 2;
  .chart-tooltip-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    .chart-gym-logo {
      padding: 7px;
      width: 40px;
      vertical-align: middle;
      height: 40px;
      border-radius: 50%;
      background-color: #aa91fe;
    }
    .chart-dyn-text {
      font-size: 30px;
      font-weight: 700;
      line-height: 40px;
      vertical-align: middle;
    }
    .chart-dyn-interval {
      font-size: 30px;
    }
    .chart-interval-arrow {
      font-size: 40px;
    }
  }
  .chart-tooltip-label {
    font-size: 52px;
    text-align: left;
    padding: 0 10px;
  }
  #chart-dashed-line {
    display: inline-block;
    position: absolute;
    right: -20px;
    top: 100px;
    overflow-y: hidden;
    height: 400px;
    margin-left: 20px;
    width: 2px;
    background-image: linear-gradient(
      to bottom,
      #f3f0ff 60%,
      rgba(255, 255, 255, 0) 40%
    );
    background-position: left;
    background-size: 1px 20px;
    background-repeat: repeat-y;
  }
}
</style>
