import "bootstrap.css";
import { createApp } from "vue";
import { registerBarcodeSpecialized } from "@mescius/wijmo.vue2.barcode.specialized";
import App from "./app.vue";

const app = createApp(App);
registerBarcodeSpecialized(app);
app.mount('#app');