<template>
    <div class="container-fluid">
        <div class="auth">
            <div ref="signIn" />
        </div>
        <wj-flex-grid #grid selectionMode="MultiRange" :showMarquee="true" :isReadOnly="!user" :itemsSource="products"
            :loadedRows="loadedRows">
        </wj-flex-grid>
    </div>
</template>

<script>
import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue"

import { GoogleSheet } from "@mescius/wijmo.cloud";
import { DataMap } from "@mescius/wijmo.grid";
import { registerGrid } from "@mescius/wijmo.vue2.grid";

const SHEET_ID_NW = '1qnf-FCONZj_AmOlyNkpIA3mKvP8FQtVOr7K8Awpo360';
const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';

let App = {
    name: "App",

    data: function () {

        // create the GoogleSheet data source
        let gs = new GoogleSheet(SHEET_ID_NW, API_KEY, {
            sheets: ['Products', 'Categories', 'Suppliers']
        });

        // expose products, current user
        return {
            products: gs.getSheet('Products'),
            user: null
        };
    },
    mounted: function () {
        const CLIENT_ID = '4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com'
        window.google.accounts.id.initialize({
            client_id: CLIENT_ID,
            callback: (credentialResponse) => {
                if (!credentialResponse || !credentialResponse.credential) {
                    return console.log('You are not logged in!');
                }
                this.user = credentialResponse;
            },
        })
        window.google.accounts.id.renderButton(
            this.$refs.signIn, {
            theme: "outline",
            size: "large"
        }
        )

        if (!this.user)
            window.google.accounts.id.prompt();
    },

    methods: {

        // assign data maps to grid columns
        loadedRows: function (grid) {
            let gs = this.products.googleSheet;
            let categoryCol = grid.getColumn('CategoryID');
            if (categoryCol && !categoryCol.dataMap) {
                categoryCol.header = 'Category';
                categoryCol.width = 200;
                categoryCol.dataMap = new DataMap(gs.getSheet('Categories'), 'CategoryID', 'CategoryName');
            }
            let supplierCol = grid.getColumn('SupplierID');
            if (supplierCol && !supplierCol.dataMap) {
                supplierCol.header = 'Supplier';
                supplierCol.width = 200;
                supplierCol.dataMap = new DataMap(gs.getSheet('Suppliers'), 'SupplierID', 'CompanyName');
            }
        }
    },
};

const app = createApp(App);
// register all components and directives from Wijmo modules
registerGrid(app);
app.mount('#app');

</script>

<style>
.wj-flexgrid {
    height: 350px;
}

.auth {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px;
}
</style>