import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridFilter } from "@mescius/wijmo.vue2.grid.filter";
import { registerInput } from "@mescius/wijmo.vue2.input";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerInput(app);
registerGridFilter(app);
app.mount('#app');