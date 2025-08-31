import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerViewer } from "@mescius/wijmo.vue2.viewer";
import App from "./app.vue";

const app = createApp(App);
registerViewer(app);
app.mount('#app');