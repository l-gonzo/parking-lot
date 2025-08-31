import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
// support drag/drop on touch devices
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridFilter } from "@mescius/wijmo.vue2.grid.filter";
import { registerGridGrouppanel } from "@mescius/wijmo.vue2.grid.grouppanel";
import App from "./app.vue";

const app = createApp(App);
// support drag/drop on touch devices
registerGrid(app);
registerGridFilter(app);
registerGridGrouppanel(app);
app.mount('#app');