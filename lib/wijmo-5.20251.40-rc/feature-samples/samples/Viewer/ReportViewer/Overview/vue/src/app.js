import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerViewer } from "@mescius/wijmo.vue2.viewer";
import App from "./app.vue";

const app = createApp(App);
registerInput(app);
registerViewer(app);
app.mount('#app');