import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerChartAnimation } from "@mescius/wijmo.vue2.chart.animation";
import App from "./app.vue";

const app = createApp(App);
registerInput(app);
registerChart(app);
registerChartAnimation(app);
app.mount('#app');