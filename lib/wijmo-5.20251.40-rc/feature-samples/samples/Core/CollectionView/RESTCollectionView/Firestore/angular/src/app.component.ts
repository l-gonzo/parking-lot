import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ChangeDetectorRef, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { RestCollectionViewFirestore } from './rest-collection-view-firestore';
import { OAuth2 } from '@mescius/wijmo.cloud';
//
// Firestore info
const PROJECT_ID = 'test-9c0be';
const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
const CLIENT_ID = '4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com';
const SCOPES = ['https://www.googleapis.com/auth/userinfo.email'];
//
// field info for Customers table
const fields = 'CustomerID,CompanyName,ContactName,ContactTitle,Address,City,Region,PostalCode,Country,Phone,Fax'.split(
  ',',
);
//
@Component({
  standalone: true,
  imports: [WjGridModule, WjGridFilterModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  msg = '';
  isReadOnly = true;
  view = new RestCollectionViewFirestore(PROJECT_ID, API_KEY, 'Customers', {
    fields: fields,
    pageSize: 8,
    sortDescriptions: ['CustomerID'],
  });
  auth = new OAuth2(API_KEY, CLIENT_ID, SCOPES, {
    userChanged: (s: any) => {
      let user = s.user;
      let oAuthBtn = document.getElementById('auth-btn') as HTMLButtonElement;

      // update button text
      oAuthBtn.textContent = user ? 'Sign Out' : 'Sign In';

      // apply OAuth id token to the RestCollectionViewFirestore
      this.view.idToken = s.idToken;

      // make the grid read-only if the user is not signed in
      this.isReadOnly = user == null;

      // update message
      this.msg = user
        ? 'You are signed in as [<b>' + user.eMail + '</b>], so you may edit the grid (if you have permissions).'
        : 'You are not signed in, so you cannot edit the grid.';

      this._chDetector.detectChanges();
    },
  });

  constructor(private readonly _chDetector: ChangeDetectorRef) {}

  // apply auto-numbering cell template
  initGrid(theGrid: any) {
    theGrid.topLeftCells.columns[0].cellTemplate = ($: any) => $.text || ($.row.index + 1).toString();
  }

  // log in/out
  logInOut() {
    if (this.auth.user) {
      this.auth.signOut();
    } else {
      this.auth.signIn();
    }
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
