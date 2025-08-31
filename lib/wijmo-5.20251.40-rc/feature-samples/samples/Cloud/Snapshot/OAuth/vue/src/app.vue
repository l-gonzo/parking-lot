<template>
    <div class="container-fluid" v-if="snapshot">
        <div class="auth">
            <div ref="signIn" />
        </div>
        <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :isReadOnly="!user" :itemsSource="snapshot">
            <wj-flex-grid-column binding="id" header="ID" />
            <wj-flex-grid-column binding="name" header="Name" />
            <wj-flex-grid-column binding="type" header="Type" />
        </wj-flex-grid>
    </div>
    <div class="container-fluid" v-else>
        <h4>
            IE and Safari are not supported
        </h4>
        <p>
            Sorry, this sample requires features that are not available in IE or Safari.
            Please try it in Chrome, Firefox, or Edge.
        </p>
        <p>
            Running the firestore client libraries in IE or Safari is possible, but
            requires a polyfill. For more information, please see
            <a href="https://firebase.google.com/support/guides/environments_js-sdk">
                Supported environments for the Firebase JavaScript SDK</a>.
        </p>
    </div>
</template>

<script>
import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue"

import { isIE, isSafari } from "@mescius/wijmo";
import { Snapshot } from "@mescius/wijmo.cloud";
import { registerGrid } from "@mescius/wijmo.vue2.grid";

let App = {
    name: "App",

    data: function () {

        // IE and Safari are not supported
        if (isIE() || isSafari()) {
            return { snapshot: null };
        }

        // initialize the Firestore web client libraries
        const firebaseConfig = {
            apiKey: "AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y",
            authDomain: "test-9c0be.firebaseapp.com",
            databaseURL: "https://test-9c0be.firebaseio.com",
            projectId: "test-9c0be",
            storageBucket: "test-9c0be.appspot.com",
            messagingSenderId: "60621001861",
            appId: "1:60621001861:web:41612ef8a472741dbd45ec"
        };
        const firebase = window['firebase'];
        firebase.initializeApp(firebaseConfig);

        // create the Snapshot
        const db = firebase.firestore();
        const restaurants = db.collection('restaurants');
        const snapshot = new Snapshot(restaurants, {
            //query: restaurants.where('type', 'in', ['Japanese', 'German' ]),
            //deferCommits: true,
            //pageSize: 5
        });

        // expose snapshot
        return {
            snapshot: snapshot,
            isReadOnly: true,
            user: null
        };
    },

    mounted: function () {

        // IE and Safari are not supported
        if (isIE() || isSafari()) {
            return;
        }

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
    height: 300px;
}

.auth {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px;
}
</style>