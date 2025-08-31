import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataService, countries, TDataItem } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  view: wijmo.CollectionView;
  theItem: TDataItem = <any>{};
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.view = new wijmo.CollectionView(dataService.getData(), {
      sortDescriptions: ['country'],
      getError: this.getError.bind(this),
    });
  }
  //
  validateForm(input: HTMLInputElement) {
    let propName = input.id;
    //
    this.theItem[propName] = input.value;
    input.setCustomValidity(this.view.getError(this.theItem, propName));
  }
  //
  // CollectionView validation function
  getError(item: TDataItem, propName: string): string | null {
    switch (propName) {
      case 'country':
        return countries.indexOf(item.country) < 0 ? 'Invalid Country' : '';
      case 'downloads':
      case 'sales':
      case 'expenses':
        return item[propName] < 0 ? 'Negative values not allowed!' : '';
      case 'active':
        return item.active && item.country.match(/^(US|Germany)$/)
          ? 'Active items not allowed in the US or Germany!'
          : '';
      case null:
        let errors = [];
        for (let key in item) {
          let err = this.getError(item, key);
          if (err) errors.push(err);
        }
        return errors.length > 1 ? 'this item has ' + errors.length + ' errors' : errors.length == 1 ? errors[0] : null;
    }
    return null;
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
