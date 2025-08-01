<script>
import { Line, mixins } from "vue-chartjs";
const { reactiveProp } = mixins;

// let  gradient = null;

export default {
  extends: Line,
  mixins: [reactiveProp],
  props: {
    chartData: {
      type: Object,
      default: () => {},
    },
    seriesLineColor: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
            padding:{
              right: 30,
              left: 10
            }
        },
        pointLabels: {
          lineHeight: 10,
        },
        scales: {
          y: {
            max: 5,
            min: 0,
            ticks: {
              stepSize: 0.5,
            },
          },
          xAxes: [
            {
              color: "#2F366E",
              ticks: {
                fontSize: 16,
                fontWeight: 500,
                fontFamily: "Montserrat",
                fontColor: "#fff",
                padding: 10,
              },
              gridLines: {
                zeroLineColor: "#2F366E",
                color: "#2F366E",
                drawOnChartArea: true,
                drawTicks: false,
              },
            },
          ],
          yAxes: [
            {
              color: "#2F366E",
              ticks: {
                padding: 10,
                fontWeight: 500,
                fontFamily: "Montserrat",
                fontSize: 16,
                fontColor: "#fff",
                min: 0,
                max: 100,
                callback: function (value) {
                  return value + "%";
                },
              },
              major: {
                enabled: true,
                fontSize: 10,
                fontStyle: "bold",
              },
              gridLines: {
                display: false,
              },
            },
          ],
        },
        legend: {
          display: false,
        },
        fill: false,
        interaction: {
          intersect: false,
        },
        radius: 0,
        tooltips: {
          intersect: false,
          mode: "nearest",
          caretPadding: 15,
          displayColors: false,
          yPadding: 20,
          xPadding: 40,
          titleAlign: "center",
          titleFontSize: 16,
          titleFontWeight: 600,
          titleFontFamily: "Montserrat",
          titleMarginBottom: 0,
          backgroundColor: `rgba(${this.seriesLineColor} 1)`,
          callbacks: {
            title: (tooltipItem, data) => {
              const tooltiplabelValue =
                parseInt(
                  data.datasets[tooltipItem[0].datasetIndex].data[
                    tooltipItem[0].index
                  ]
                ) + "%";
              return `${tooltiplabelValue}`;
            },
            label: () => {
              return "";
            },
          },
        },
      },
    };
  },
  mounted() {
    this.renderChart(this.chartData, this.options);
  },
  methods: {},
  watch: {
    chartData() {
      this.$data._chart.update();
    },
  },
};
</script>
