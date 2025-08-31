import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import App from "./app.vue";

const app = createApp(App);
registerInput(app);
registerGrid(app);
registerChart(app);
app.mount('#app');