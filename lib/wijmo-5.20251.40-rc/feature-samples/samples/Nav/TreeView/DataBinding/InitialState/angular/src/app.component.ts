import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import { DataService, TreeItem } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjNavModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: TreeItem[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  onTreeSelectedLoadedItems(s: WjTreeView) {
    s.selectedItem = this.findItem(s.itemsSource as TreeItem[], 'Solar Panel');
  }
  onTreeCollapsedLoadedItems(s: WjTreeView) {
    s.collapseToLevel(0);
  }
  onTreeExpandedLoadedItems(s: WjTreeView) {
    s.collapseToLevel(10);
  }
  // finds an item in a hierarchical array
  findItem(arr: TreeItem[], text: string): TreeItem | null {
    for (let i = 0; arr && i < arr.length; i++) {
      if (arr[i].header.indexOf(text) > -1) {
        return arr[i];
      }
      //
      let item = this.findItem(arr[i].items, text);
      if (item) {
        return item;
      }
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
