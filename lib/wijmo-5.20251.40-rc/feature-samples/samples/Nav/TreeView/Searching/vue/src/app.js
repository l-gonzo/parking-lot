import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerNav } from "@mescius/wijmo.vue2.nav";
import App from "./app.vue";

const app = createApp(App);
registerInput(app);
registerNav(app);
app.mount('#app');