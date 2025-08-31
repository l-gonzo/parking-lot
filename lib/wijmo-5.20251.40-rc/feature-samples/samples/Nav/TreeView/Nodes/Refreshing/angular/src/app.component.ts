import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
import { DataService } from './app.data';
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
  data: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  ngAfterViewInit() {
    this.theTree.selectedItem = this.theTree.itemsSource[0];
  }
  //
  onItemDataClick(s: WjTreeView) {
    this.theTree.selectedNode.refresh({
      header: 'given itemData ' + Date.now(),
      items: [{ header: 'first child' }, { header: 'second child' }],
    });
  }
  //
  onItemSourceClick() {
    let node = this.theTree.selectedNode,
      arr = node.itemsSource;
    //
    arr[node.index] = {
      header: 'updated itemData ' + Date.now(),
      items: [{ header: 'first child' }, { header: 'second child' }],
    };
    //
    node.refresh();
  }
  //
  onReloadClick() {
    this.theTree.loadTree(true);
    this.theTree.selectedItem = this.theTree.itemsSource[0];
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
