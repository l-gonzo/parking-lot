import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerGauge } from "@mescius/wijmo.vue2.gauge";
import App from "./app.vue";

const app = createApp(App);
registerInput(app);
registerGauge(app);
app.mount('#app');