<template>
    <div class="container-fluid" v-if="snapshot">
        <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :isReadOnly="true" :itemsSource="snapshot">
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

<script setup>
import { Snapshot } from "@mescius/wijmo.cloud";
import { isIE, isSafari } from "@mescius/wijmo";
import { ref } from "vue";

const snapshot = ref(null);

// IE and Safari are not supported
if (isIE() || isSafari()) {
    snapshot.value = null;
} else {
    // initialize the Firestore web client libraries
    const firebaseConfig = {
        apiKey: "AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y",
        authDomain: "test-9c0be.firebaseapp.com",
        databaseURL: "https://test-9c0be.firebaseio.com",
        projectId: "test-9c0be",
        storageBucket: "test-9c0be.appspot.com",
        messagingSenderId: "60621001861",
        appId: "1:60621001861:web:41612ef8a472741dbd45ec",
    };
    const firebase = window["firebase"];
    firebase.initializeApp(firebaseConfig);

    // create the Snapshot
    const db = firebase.firestore();
    const restaurants = db.collection("restaurants");
    snapshot.value = new Snapshot(restaurants, {
        //query: restaurants.where('type', 'in', ['Japanese', 'German' ]),
        //deferCommits: true,
        //pageSize: 5
    }); // expose snapshot
}


</script>

<style>
.wj-flexgrid {
    height: 300px;
}
</style>