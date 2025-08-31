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
import { DataService, TDataItem } from './app.data';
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
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.view = new wijmo.CollectionView(dataService.getData());
    //
    // change the filter
    document.addEventListener('change', (e) => {
      let filterType = (<HTMLInputElement>e.target).value;
      //
      this.view.filter = (item: TDataItem) => {
        switch (filterType) {
          case 'country':
            return item.country == 'US';
          case 'sales':
            return item.sales > 9000;
          case 'downloads':
            return item.downloads > 19000;
          default:
            return true;
        }
      };
    });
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
