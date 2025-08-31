import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjcInput from '@mescius/wijmo.input';

@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
  editingItem: any;

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData();
  }

  @ViewChild('popup', { static: true }) popup: wjcInput.Popup;
  @ViewChild('cboCountry', { static: true }) cboCountry: wjcInput.ComboBox;
  @ViewChild('numberSales', { static: true }) numberSales: wjcInput.InputNumber;
  @ViewChild('numberExpenses', { static: true }) numberExpenses: wjcInput.InputNumber;

  initializeGrid(flex: wjcGrid.FlexGrid) {
    // add 'edit button' to row header cells
    flex.formatItem.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) => {
      if (e.panel == s.rowHeaders && e.col == 0) {
        e.cell.innerHTML = '<span class="wj-glyph-pencil"></span>';
      }
    });

    // handle button clicks
    flex.addEventListener(flex.hostElement, 'click', (e: MouseEvent) => {
      let ht = flex.hitTest(e);
      if (ht.panel == flex.rowHeaders) {
        // prepare form
        this.editingItem = flex.rows[ht.row].dataItem;
        this.cboCountry.selectedItem = this.editingItem.country;
        this.numberSales.value = this.editingItem.sales;
        this.numberExpenses.value = this.editingItem.expenses;
        // show the form
        this.popup.show(true, (s: wjcInput.Popup) => {
          if (s.dialogResult == 'wj-hide-ok') {
            // commit changes if the user pressed the OK button
            (<wjcCore.CollectionView>flex.collectionView).editItem(this.editingItem);
            this.editingItem.country = this.cboCountry.selectedValue;
            this.editingItem.sales = this.numberSales.value;
            this.editingItem.expenses = this.numberExpenses.value;
            (<wjcCore.CollectionView>flex.collectionView).commitEdit();
          }
          // return focus to the grid
          flex.focus();
        });
      }
    });
  }

  private _getData() {
    // create some random data
    let data = [];
    for (let i = 0; i < this.countries.length; i++) {
      data.push({
        id: i,
        country: this.countries[i],
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        overdue: i % 4 == 0,
      });
    }

    return data;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
