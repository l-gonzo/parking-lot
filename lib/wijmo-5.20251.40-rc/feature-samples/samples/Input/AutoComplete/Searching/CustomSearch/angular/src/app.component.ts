import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  itemsSourceFunction = (query: string, max: number, callback: Function) => {
    // empty query? no results
    if (!query) {
      callback(null);
      return;
    }
    //
    // find items that start with the user input
    let allItems = this.dataService.getData(),
      queryItems = [],
      rx = new RegExp('^' + query, 'i');
    //
    for (let i = 0; i < allItems.length && queryItems.length < max; i++) {
      if (rx.test(allItems[i].country)) {
        queryItems.push(allItems[i]);
      }
    }
    callback(queryItems);
  };
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
