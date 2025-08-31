import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
//
import { createApp } from "vue";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import App from "./app.vue";

const app = createApp(App);
registerChart(app);
app.mount('#app');