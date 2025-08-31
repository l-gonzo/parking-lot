import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartInteraction } from "@mescius/wijmo.vue2.chart.interaction";
import { registerChartFinance } from "@mescius/wijmo.vue2.chart.finance";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerInput(app);
registerChart(app);
registerChartInteraction(app);
registerChartFinance(app);
app.mount('#app');