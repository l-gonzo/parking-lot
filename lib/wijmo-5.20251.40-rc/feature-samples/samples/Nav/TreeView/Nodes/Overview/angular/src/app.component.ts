import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjCore from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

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
  @ViewChild('theTree', { static: true }) theTree: WjTreeView;
  data: TreeItem[];
  scanResult: string;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  onLoadedItems() {
    this._scan(true);
  }
  //
  scanNode(s: WjTreeView) {
    this._scan(true);
  }
  //
  _scan(visible: boolean) {
    let result = '';
    for (let node = this.theTree.nodes[0]; node; node = node.next(visible)) {
      result +=
        wjCore.format('{header}', node.dataItem) +
        wjCore.format(
          ' <span class="node-info">(level: {level}, index: {index}, isCollapsed: {isCollapsed})</span><br/>',
          node,
        );
    }
    this.scanResult = result;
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
