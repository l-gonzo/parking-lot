import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjCore from '@mescius/wijmo';
import * as wjNav from '@mescius/wijmo.nav';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule } from '@mescius/wijmo.angular2.nav';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjNavModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  lazyLoadFunction = (node: wjNav.TreeNode, callback: Function) => {
    setTimeout(() => {
      let result = this._getLazyData();
      callback(result);
    }, 1000);
  };
  //
  onIsCollapsedChanging(e: wjNav.TreeNodeEventArgs) {
    let node = e.node,
      tree = node.treeView;
    //
    if (!node.isCollapsed && node.dataItem.reload) {
      // remove previous lazy-loaded items from data source
      node.dataItem.items = [];
      //
      // re-bind the tree to remove the old nodes
      tree.loadTree();
    }
  }
  //
  // lazy data (re-loaded when opening nodes)
  private _getLazyData() {
    let creationTime = wjCore.Globalize.format(new Date(), 'hh:mm:ss');
    //
    return [
      { header: 'Empty Node at: ' + creationTime },
      {
        header: 'Node with child nodes at: ' + creationTime,
        items: [{ header: 'hello' }, { header: 'world' }],
      },
      { header: 'Lazy node <i>(reload when opening)</i>', items: <any>[], reload: true },
    ];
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
