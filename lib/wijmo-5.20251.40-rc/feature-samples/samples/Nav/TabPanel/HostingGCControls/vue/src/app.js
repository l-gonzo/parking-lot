import { createApp } from "vue";
import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerGauge } from "@mescius/wijmo.vue2.gauge";
import { registerNav } from "@mescius/wijmo.vue2.nav";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerChart(app);
registerGauge(app);
registerNav(app);
app.mount('#app');