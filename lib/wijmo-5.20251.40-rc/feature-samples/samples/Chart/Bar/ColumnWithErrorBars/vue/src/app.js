import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartAnalytics } from "@mescius/wijmo.vue2.chart.analytics";
import { registerChartAnimation } from "@mescius/wijmo.vue2.chart.animation";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerChart(app);
registerChartAnalytics(app);
registerChartAnimation(app);
app.mount('#app');