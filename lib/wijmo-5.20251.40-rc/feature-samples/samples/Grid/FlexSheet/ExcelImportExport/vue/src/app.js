import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerGridSheet } from "@mescius/wijmo.vue2.grid.sheet";
import App from "./app.vue";

const app = createApp(App);
registerGridSheet(app);
app.mount('#app');