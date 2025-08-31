import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerGauge } from "@mescius/wijmo.vue2.gauge";
import App from "./app.vue";

const app = createApp(App);
registerChart(app);
registerGauge(app);
app.mount('#app');