import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerNav } from "@mescius/wijmo.vue2.nav";
import App from "./app.vue";

const app = createApp(App);
registerNav(app);
app.mount('#app');