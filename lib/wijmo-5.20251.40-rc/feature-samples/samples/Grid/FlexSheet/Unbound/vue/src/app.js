import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerGridSheet } from "@mescius/wijmo.vue2.grid.sheet";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerGridSheet(app);
app.mount('#app');