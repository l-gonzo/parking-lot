import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule, WjAutoComplete } from '@mescius/wijmo.angular2.input';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import { DataService, TreeItem } from './app.data';

class searchItem {
  item: any;
  path: string;
  keywords: string;
}

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjNavModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('theTree', { static: true }) theTree: WjTreeView;
  @ViewChild('searchAutoComplete', { static: true }) autocomplete: WjAutoComplete;
  treeData: TreeItem[];
  autoCompleteData: searchItem[];
  data: TreeItem[];

  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = this.dataService.getData();
    this.autoCompleteData = this._getSearchList(this.data);
  }

  ngAfterViewInit() {
    this.theTree.itemsSource = this.data;
  }

  onSelectedIndexChanged(s: WjAutoComplete) {
    if (s.selectedItem) {
      this.theTree.selectedItem = s.selectedItem.item;
    }
  }

  private _getSearchList(items: TreeItem[], searchList?: null | searchItem[], path?: string | null): searchItem[] {
    // set defaults
    if (searchList == null) searchList = [];
    if (path == null) path = '';

    // add items and sub-items
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      searchList.push({
        item: item,
        path: path + item.header,
        keywords: item.keywords,
      });
      if (item.items) {
        this._getSearchList(item.items, searchList, path + item.header + ' / ');
      }
    }
    return searchList;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
