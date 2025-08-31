<template>
    <div class="container-fluid">
        <div class="auth">
            <div ref="signIn" />
        </div>
        <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :isReadOnly="!user" :autoGenerateColumns="false"
            :itemsSource="products">
            <wj-flex-grid-column binding="ProductID" header="ID" />
            <wj-flex-grid-column binding="ProductName" header="Product Name" :width="200" />
            <wj-flex-grid-column binding="CategoryID" header="Category" :width="150" :dataMap="mapCat" />
            <wj-flex-grid-column binding="SupplierID" header="Supplier" :width="150" :dataMap="mapSup" />
            <wj-flex-grid-column binding="UnitPrice" header="Unit Price" format="n2" />
            <wj-flex-grid-column binding="QuantityPerUnit" header="Qty per Unit" :width="150" />
            <wj-flex-grid-column binding="UnitsInStock" header="Units in Stock" />
            <wj-flex-grid-column binding="Discontinued" />
        </wj-flex-grid>
    </div>
</template>

<script>
import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue"

import { Firestore } from "@mescius/wijmo.cloud";
import { SortDescription } from "@mescius/wijmo";
import { DataMap } from "@mescius/wijmo.grid";
import { registerGrid } from "@mescius/wijmo.vue2.grid";

const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';

let App = {
    name: "App",

    data: function () {

        // create the Firestore data source
        const PROJECT_ID = 'test-9c0be';
        let fs = new Firestore(PROJECT_ID, API_KEY, {
            collections: ['Products', 'Categories', 'Suppliers']
        });

        // expose products, data maps, current user
        let products = fs.getCollection('Products');
        products.sortDescriptions.push(new SortDescription('ProductID', true));
        let mapCat = new DataMap(fs.getCollection('Categories'), 'CategoryID', 'CategoryName');
        let mapSup = new DataMap(fs.getCollection('Suppliers'), 'SupplierID', 'CompanyName');
        return {
            products: products,
            mapCat: mapCat,
            mapSup: mapSup,
            user: null
        };
    },

    mounted: function () {
        const CLIENT_ID = '4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com';
        window.google.accounts.id.initialize({
            client_id: CLIENT_ID,
            callback: (credentialResponse) => {
                if (!credentialResponse || !credentialResponse.credential) {
                    return console.log('You are not logged in!');
                }
                this.user = credentialResponse;
            },
        });

        window.google.accounts.id.renderButton(
            this.$refs.signIn, {
            theme: "outline",
            size: "large"
        }
        )

        if (!this.user)
            window.google.accounts.id.prompt();
    }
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