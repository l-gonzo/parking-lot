import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridTransposed } from "@mescius/wijmo.vue2.grid.transposed";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerGridTransposed(app);
app.mount('#app');