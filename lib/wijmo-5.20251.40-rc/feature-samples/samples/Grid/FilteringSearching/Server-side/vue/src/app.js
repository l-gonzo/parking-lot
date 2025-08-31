import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridFilter } from "@mescius/wijmo.vue2.grid.filter";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerGridFilter(app);
app.mount('#app');