import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjNav from '@mescius/wijmo.nav';
import { PartialNodeLoader } from './LazyLoadTreeView';
//

import '@angular/compiler';
import { Component, Inject, ViewChild, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import * as DataService from './app.data';
//
@Component({
  standalone: true,
  providers: [],
  imports: [WjNavModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  @ViewChild('theTree', { static: true }) theTree: wjNav.TreeView;
  constructor() {
    this.data = DataService.getData(3, 40);
  }

  ngAfterViewInit() {
    this.theTree.lazyLoadFunction = this.lazyLoadFunction;
  }

  initTreeView(theTree: wjNav.TreeView) {
    // Enable partial lazy loading.
    // Nodes are loaded lazily and added to the TreeView when the 'Load More' button is clicked,
    // in increments of the specified pageSize.
    // Ensure the lazyLoadFunction is assigned to the TreeView before invoking this function.
    new PartialNodeLoader(theTree, 5, (treeView: wjNav.TreeView) => {
      const level = 3;
      const nodesPerLevel = 10;
      return Promise.resolve(DataService.getData(level, nodesPerLevel, treeView.itemsSource.length));
    });
  }

  lazyLoadFunction(node: wjNav.TreeNode, callback: any) {
    setTimeout(function () {
      var data = DataService.getData(node.level + 2, 50);
      callback(data); // return result to control
    }, 1000); // mock server delay
  }
}
//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
