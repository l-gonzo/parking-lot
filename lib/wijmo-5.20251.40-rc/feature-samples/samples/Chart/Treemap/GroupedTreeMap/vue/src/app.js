import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartHierarchical } from "@mescius/wijmo.vue2.chart.hierarchical";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerChart(app);
registerChartHierarchical(app);
app.mount('#app');