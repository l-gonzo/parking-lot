import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import { CollectionView } from '@mescius/wijmo';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import { DataService, TDataItem } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, WjGridFilterModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  view: CollectionView;
  filterText: string;

  constructor(@Inject(DataService) private dataService: DataService) {
    this.view = new CollectionView(dataService.getData());

    // country filter
    this.view.filters.push((item: TDataItem) => {
      return this.filterText ? item.country.toLowerCase().indexOf(this.filterText) > -1 : true;
    });
  }

  // update country filter
  updateFilter(value: string) {
    this.filterText = value;
    this.view.refresh();
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
