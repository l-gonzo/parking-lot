import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService, TDataItem } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('theAutoComplete', { static: true }) theAutoComplete: input.AutoComplete;
  view: wijmo.CollectionView;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.view = new wijmo.CollectionView(dataService.getData(), {
      filter: this._filterFunction,
    });
  }
  //
  private _filter = true;
  get filter() {
    return this._filter;
  }
  set filter(value: boolean) {
    if (this._filter !== value) {
      this.view.filter = value ? this._filterFunction : null;
      this.theAutoComplete.itemsSource = this.view.items;
      this._filter = value;
    }
  }
  //
  private _filterFunction(item: TDataItem) {
    return item.popk > 50000;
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
