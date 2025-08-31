import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ChangeDetectorRef, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//
import { GoogleSheet, Sheet } from '@mescius/wijmo.cloud';
import { FlexGrid, DataMap } from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
const SHEET_ID_NW = '1qnf-FCONZj_AmOlyNkpIA3mKvP8FQtVOr7K8Awpo360';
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
  products: Sheet;
  user: any;
  _auth: any;

  constructor(private cdRef: ChangeDetectorRef) {
    // create the GoogleSheet data source
    let gs = new GoogleSheet(SHEET_ID_NW, API_KEY, {
      sheets: ['Products', 'Categories', 'Suppliers'],
    });

    // expose products
    this.products = gs.getSheet('Products');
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

  // assign data maps to grid columns
  loadedRows(s: FlexGrid) {
    let gs = this.products.googleSheet;
    let categoryCol = s.getColumn('CategoryID');
    if (categoryCol && !categoryCol.dataMap) {
      categoryCol.header = 'Category';
      categoryCol.width = 200;
      categoryCol.dataMap = new DataMap(gs.getSheet('Categories'), 'CategoryID', 'CategoryName');
    }
    let supplierCol = s.getColumn('SupplierID');
    if (supplierCol && !supplierCol.dataMap) {
      supplierCol.header = 'Supplier';
      supplierCol.width = 200;
      supplierCol.dataMap = new DataMap(gs.getSheet('Suppliers'), 'SupplierID', 'CompanyName');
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
