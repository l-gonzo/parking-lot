import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartFinance } from "@mescius/wijmo.vue2.chart.finance";
import { registerChartInteraction } from "@mescius/wijmo.vue2.chart.interaction";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerChart(app);
registerChartFinance(app);
registerChartInteraction(app);
app.mount('#app');