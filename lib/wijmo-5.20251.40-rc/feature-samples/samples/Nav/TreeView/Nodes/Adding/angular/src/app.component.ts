import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import '@angular/compiler';
import './styles.css';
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
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  ngAfterViewInit() {
    this.theTree.selectedItem = this.theTree.itemsSource[0];
  }
  //
  onFirstClick() {
    var theTree = this.theTree;
    var newItem = { header: (document.getElementById('theInput') as HTMLInputElement).value },
      node = theTree.selectedNode;
    if (node) {
      theTree.selectedNode = node.addChildNode(0, newItem);
    } else {
      theTree.selectedNode = theTree.addChildNode(0, newItem);
    }
  }
  //
  onLastClick() {
    var theTree = this.theTree;
    var newItem = { header: (document.getElementById('theInput') as HTMLInputElement).value },
      node = theTree.selectedNode;
    if (node) {
      var index = node.nodes ? node.nodes.length : 0;
      theTree.selectedNode = node.addChildNode(index, newItem);
    } else {
      var index = theTree.nodes ? theTree.nodes.length : 0;
      theTree.selectedNode = theTree.addChildNode(index, newItem);
    }
  }
  //
  onNoSelClick() {
    this.theTree.selectedNode = null;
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
