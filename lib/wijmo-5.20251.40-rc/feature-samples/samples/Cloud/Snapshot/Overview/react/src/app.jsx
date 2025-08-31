import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import { Snapshot } from '@mescius/wijmo.cloud';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { isIE, isSafari } from '@mescius/wijmo';
import './app.css';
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
function App() {
    const [snapshot, setSnapshot] = useState();
    useEffect(() => {
        // IE and Safari are not supported
        if (isIE() || isSafari()) {
            return;
        }
        const firebase = window.firebase;
        firebase.initializeApp(firebaseConfig);
        // create the Snapshot
        const db = firebase.firestore();
        const restaurants = db.collection('restaurants');
        const snapshot = new Snapshot(restaurants, {
        //query: restaurants.where('type', 'in', ['Japanese', 'German' ]),
        //deferCommits: true,
        //pageSize: 5
        });
        setSnapshot(snapshot);
    }, []);
    if (!isIE() && !isSafari()) {
        return (<div className="container-fluid">
        <FlexGrid selectionMode="MultiRange" showMarquee={true} isReadOnly={true} itemsSource={snapshot}>
          <FlexGridColumn binding="id" header="ID"/>
          <FlexGridColumn binding="name" header="Name"/>
          <FlexGridColumn binding="type" header="Type"/>
        </FlexGrid>
      </div>);
    }
    else {
        return (<div className="container-fluid">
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
      </div>);
    }
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
