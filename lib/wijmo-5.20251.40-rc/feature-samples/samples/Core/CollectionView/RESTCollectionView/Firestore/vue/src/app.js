import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
//
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridFilter } from "@mescius/wijmo.vue2.grid.filter";
import { registerInput } from "@mescius/wijmo.vue2.input";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerGridFilter(app);
registerInput(app);
app.mount('#app');