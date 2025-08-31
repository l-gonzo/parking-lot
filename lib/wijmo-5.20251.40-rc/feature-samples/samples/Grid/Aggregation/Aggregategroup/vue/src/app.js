import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridGrouppanel } from "@mescius/wijmo.vue2.grid.grouppanel";
import { registerInput } from "@mescius/wijmo.vue2.input";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerGridGrouppanel(app);
registerInput(app);
app.mount('#app');