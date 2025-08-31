import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { CollectionView } from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import { DataService, TDataItem } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, WjGridFilterModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private view: CollectionView;
  view2: CollectionView;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.view = new CollectionView(dataService.getData());
    this.view2 = new CollectionView(this.view.items);
  }
  //
  updateFilter(value: string) {
    // update first CollectionView's filter
    this.view.filter = (item: TDataItem) => {
      return value ? item.country.toLowerCase().indexOf(value) > -1 : true;
    };
    //
    // update second collection view's sourceCollection
    this.view2.sourceCollection = this.view.items;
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
