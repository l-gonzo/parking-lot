import "bootstrap.css";
import { createApp } from "vue";
import { registerBarcodeCommon } from "@mescius/wijmo.vue2.barcode.common";
import App from "./app.vue";

const app = createApp(App);
registerBarcodeCommon(app);
app.mount('#app');