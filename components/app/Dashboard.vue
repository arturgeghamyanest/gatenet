<template>
  <templates-jumbotron title="Dashboard">
    <div class="px-3 px-md-0 pt-42">
      <div class="row">
        <div
          class="col-xxl-3 col-lg-6"
          v-for="(item, index) in list"
          :key="index"
        >
          <app-dashboard-card
            :label="item.label"
            :img="item.img"
            :unit="item.unit"
            :header-class="item.headerClass"
            :value="item.value"
          />
        </div>
      </div>
    </div>
    <div class="dashboard-charts-part mt-xxl-1 mt-4">
      <div class="row">
        <div class="col-xxl-6">
          <app-chart-section
            heading="Staking APR %*"
            sectionIs="staking"
            color="secondary"
          >
            <template>
              <div>
                <app-gate-chart seriesLineColor="96, 73, 247,"></app-gate-chart>
              </div>
            </template>
          </app-chart-section>
        </div>

        <div class="col-xxl-6">
          <app-chart-section
            heading="Total GATE Staked"
            sectionIs="total-staked"
          >
            <template>
              <div>
                <app-gate-chart
                  seriesLineColor="197, 80, 228,"
                ></app-gate-chart>
              </div>
            </template>
          </app-chart-section>
        </div>
      </div>
    </div>
  </templates-jumbotron>
</template>
<script>
import dashboard from "~/mixins/dashboard.js";

export default {
  mixins: [dashboard],
};
</script>
<style lang="scss" scoped>
@import "@/assets/scss/components/dashboard.scss";
</style>
