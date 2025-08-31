import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerInput(app);
registerGrid(app);
app.mount('#app');