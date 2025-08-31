import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ChangeDetectorRef, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//
import { Firestore, Collection } from '@mescius/wijmo.cloud';
import { SortDescription } from '@mescius/wijmo';
import { DataMap } from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
declare var google: any;
//
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  products: Collection;
  mapCat: DataMap;
  mapSup: DataMap;
  user: any;

  constructor(private cdRef: ChangeDetectorRef) {
    // create the Firestore data source
    const PROJECT_ID = 'test-9c0be';
    let fs = new Firestore(PROJECT_ID, API_KEY, {
      collections: ['Products', 'Categories', 'Suppliers'],
    });

    // expose products and data maps
    this.products = fs.getCollection('Products');
    this.products.sortDescriptions.push(new SortDescription('ProductID', true));
    this.mapCat = new DataMap(fs.getCollection('Categories'), 'CategoryID', 'CategoryName');
    this.mapSup = new DataMap(fs.getCollection('Suppliers'), 'SupplierID', 'CompanyName');
  }

  // hook up auth button
  ngOnInit() {
    (window as any).google.accounts.id.initialize({
      client_id: '4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com',
      callback: (credentialResponse: any) => {
        if (!credentialResponse || !credentialResponse.credential) {
          return console.log('You are not logged in!');
        }
        this.user = credentialResponse;
        this.cdRef.detectChanges();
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
