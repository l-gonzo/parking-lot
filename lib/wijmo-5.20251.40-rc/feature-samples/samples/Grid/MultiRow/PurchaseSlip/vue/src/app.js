import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerGridMultirow } from "@mescius/wijmo.vue2.grid.multirow";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerGridMultirow(app);
app.mount('#app');