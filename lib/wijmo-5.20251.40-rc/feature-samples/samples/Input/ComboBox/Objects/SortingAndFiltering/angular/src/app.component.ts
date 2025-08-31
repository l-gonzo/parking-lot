import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService, TDataItem } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: wijmo.CollectionView;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = new wijmo.CollectionView(dataService.getData(), {
      // 20 million people or more
      filter: (item: TDataItem) => item.popk > 20000,
      // sort and filter the collectionView
      sortDescriptions: [new wijmo.SortDescription('country', true)],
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
