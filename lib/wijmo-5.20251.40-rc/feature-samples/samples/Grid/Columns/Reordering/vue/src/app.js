import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
// support drag/drop on touch devices
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import App from "./app.vue";

const app = createApp(App);
// support drag/drop on touch devices
registerGrid(app);
app.mount('#app');