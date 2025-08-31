import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerChart(app);
app.mount('#app');