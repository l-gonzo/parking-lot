import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartHierarchical } from "@mescius/wijmo.vue2.chart.hierarchical";
import App from "./app.vue";

const app = createApp(App);
registerChart(app);
registerChartHierarchical(app);
app.mount('#app');