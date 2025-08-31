import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartAnnotation } from "@mescius/wijmo.vue2.chart.annotation";
import App from "./app.vue";

const app = createApp(App);
registerChart(app);
registerChartAnnotation(app);
app.mount('#app');