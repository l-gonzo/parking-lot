import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerChartHierarchical } from "@mescius/wijmo.vue2.chart.hierarchical";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerInput(app);
registerChartHierarchical(app);
app.mount('#app');