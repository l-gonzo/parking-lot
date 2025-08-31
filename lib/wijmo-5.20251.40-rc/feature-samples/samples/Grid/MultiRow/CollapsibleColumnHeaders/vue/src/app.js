import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerGridMultirow } from "@mescius/wijmo.vue2.grid.multirow";
import { registerInput } from "@mescius/wijmo.vue2.input";
import App from "./app.vue";

const app = createApp(App);
registerGridMultirow(app);
registerInput(app);
app.mount('#app');