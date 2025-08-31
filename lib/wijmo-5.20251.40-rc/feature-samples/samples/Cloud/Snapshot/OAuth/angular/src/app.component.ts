import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//
import { Snapshot } from '@mescius/wijmo.cloud';
import { isIE, isSafari } from '@mescius/wijmo';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
declare var google: any;
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  snapshot: Snapshot;
  isReadOnly = true;
  user: any;

  constructor() {
    // IE and Safari are not supported
    if (isIE() || isSafari()) {
      this.snapshot = null;
      return;
    }

    // initialize the Firestore web client libraries
    const firebaseConfig = {
      apiKey: 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y',
      authDomain: 'test-9c0be.firebaseapp.com',
      databaseURL: 'https://test-9c0be.firebaseio.com',
      projectId: 'test-9c0be',
      storageBucket: 'test-9c0be.appspot.com',
      messagingSenderId: '60621001861',
      appId: '1:60621001861:web:41612ef8a472741dbd45ec',
    };
    const firebase = window['firebase'];
    firebase.initializeApp(firebaseConfig);

    // create the Snapshot
    const db = firebase.firestore();
    const restaurants = db.collection('restaurants');
    this.snapshot = new Snapshot(restaurants, {
      //query: restaurants.where('type', 'in', ['Japanese', 'German' ]),
      //deferCommits: true,
      //pageSize: 5
    });
  }

  // hook up auth button
  ngAfterViewInit() {
    // IE and Safari are not supported
    if (isIE() || isSafari()) {
      return;
    }

    (window as any).google.accounts.id.initialize({
      client_id: '4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com',
      callback: (credentialResponse: any) => {
        if (!credentialResponse || !credentialResponse.credential) {
          return console.log('You are not logged in!');
        }
        this.user = credentialResponse;
      },
    });

    (window as any).google.accounts.id.renderButton(document.getElementById('signIn'), {
      theme: 'outline',
      size: 'large',
    });

    if (!this.user) (window as any).google.accounts.id.prompt();
  }
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
