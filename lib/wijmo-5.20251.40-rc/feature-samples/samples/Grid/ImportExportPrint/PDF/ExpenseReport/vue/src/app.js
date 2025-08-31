import "bootstrap.css";
import "@mescius/wijmo.styles/wijmo.css";
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
app.mount('#app');