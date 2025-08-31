import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartAnalytics } from "@mescius/wijmo.vue2.chart.analytics";
import App from "./app.vue";

const app = createApp(App);
registerChart(app);
registerChartAnalytics(app);
app.mount('#app');