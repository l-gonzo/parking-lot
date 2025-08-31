import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import '@angular/compiler';
import './styles.css';
//
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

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
export class AppComponent implements AfterViewInit {
  @ViewChild('theTree', { static: true }) theTree: WjTreeView;
  data: TreeItem[];
  theItem: any;
  theNode: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  ngAfterViewInit() {
    this.theItem = this._findItem(this.theTree.itemsSource, 'Work Table');
    this.theNode = this.theTree.getNode(this.theItem);
  }
  //
  onShowNode() {
    this.theNode.ensureVisible();
  }
  //
  onSelectNode() {
    this.theNode.select();
  }
  //
  _findItem(items: TreeItem[], text: string) {
    var node = null;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (item.header == text) {
        return item;
      }
      if (item.items) {
        item = this._findItem(item.items, text);
        if (item) {
          return item;
        }
      }
    }
    return null; //  not found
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
