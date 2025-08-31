import { createApp } from "vue";
import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { registerNav } from "@mescius/wijmo.vue2.nav";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import App from "./app.vue";

const app = createApp(App);
registerNav(app);
registerGrid(app);
app.mount('#app');