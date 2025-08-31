import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartRadar } from "@mescius/wijmo.vue2.chart.radar";
import { registerChartAnimation } from "@mescius/wijmo.vue2.chart.animation";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerChart(app);
registerChartRadar(app);
registerChartAnimation(app);
app.mount('#app');