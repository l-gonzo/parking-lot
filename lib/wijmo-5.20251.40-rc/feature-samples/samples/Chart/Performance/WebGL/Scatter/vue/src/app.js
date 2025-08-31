import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartInteraction } from "@mescius/wijmo.vue2.chart.interaction";
import App from "./app.vue";

const app = createApp(App);
registerInput(app);
registerChart(app);
registerChartInteraction(app);
app.mount('#app');