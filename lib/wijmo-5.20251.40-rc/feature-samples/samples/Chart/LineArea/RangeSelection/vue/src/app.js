import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartInteraction } from "@mescius/wijmo.vue2.chart.interaction";
import App from "./app.vue";

const app = createApp(App);
registerChart(app);
registerChartInteraction(app);
app.mount('#app');