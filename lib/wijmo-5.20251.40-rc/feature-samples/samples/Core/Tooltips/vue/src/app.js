import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
app.mount('#app');