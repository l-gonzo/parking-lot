import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import '@angular/compiler';
import './styles.css';
import * as wjCore from '@mescius/wijmo';

import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import { DataService, TreeItem } from './app.data';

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

  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }

  ngAfterViewInit() {
    this.theTree.selectedItem = this.theTree.itemsSource[0];
  }

  onSelectedItemChanged() {
    let btn = document.getElementById('btnRemove');
    wjCore.setAttribute(btn, 'disabled', this.theTree.selectedItem ? null : 'disabled');
  }
  //
  onRemoveClick() {
    let theTree = this.theTree;
    if (theTree.selectedItem) {
      // find the array that contains the item to be removed
      let parent = theTree.selectedNode.parentNode;
      let arr = parent ? parent.dataItem[theTree.childItemsPath as string] : theTree.itemsSource;

      // remove the item from the parent collection
      let index = arr.indexOf(theTree.selectedItem);
      arr.splice(index, 1);

      // refresh the tree
      theTree.loadTree();
    }
  }
}
//

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
