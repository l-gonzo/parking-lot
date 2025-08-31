import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  array: string[];
  view: wijmo.CollectionView;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.array = dataService.getData();
    this.view = new wijmo.CollectionView(dataService.getData());
    //
    this.sort(true);
  }
  //
  sort(ascending: boolean) {
    // sort JavaScript array
    this.array.sort();
    if (!ascending) {
      this.array.reverse();
    }
    //
    // sort CollectionView
    this.view.sortDescriptions.clear();
    this.view.sortDescriptions.push(new wijmo.SortDescription(null, ascending));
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
