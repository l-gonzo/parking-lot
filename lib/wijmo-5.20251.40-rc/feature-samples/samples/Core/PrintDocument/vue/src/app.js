import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerGauge } from "@mescius/wijmo.vue2.gauge";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import App from "./app.vue";

const app = createApp(App);
registerGauge(app);
registerGrid(app);
app.mount('#app');