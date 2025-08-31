import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjCore from '@mescius/wijmo';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule, WjComboBox } from '@mescius/wijmo.angular2.input';
import { WjNavModule, WjTreeView } from '@mescius/wijmo.angular2.nav';
//
@Component({
  standalone: true,
  providers: [],
  imports: [WjNavModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('cmbLevels', { static: true }) cmbLevels: WjComboBox;
  @ViewChild('cmbNodesPerLevel', { static: true }) cmbNodesPerLevel: WjComboBox;
  @ViewChild('theTree', { static: true }) theTree: WjTreeView;
  //
  levels = [1, 2, 3];
  nodesPerLevel = [5, 10, 20, 40];
  treeData: string[] = [];
  bindingMsg = '';
  //
  constructor() {
    this.treeData = this.getTreeData(5, 2);
  }

  refresh() {
    var start = Date.now();
    this.theTree.itemsSource = this.getTreeData(this.cmbNodesPerLevel.selectedValue, this.cmbLevels.selectedValue);
    this.theTree.loadTree(); // force immediate refresh
    this.bindingMsg = wjCore.format('Bound to <b>{cnt:no}</b> nodes in <b>{ms:n0}</b> ms.', {
      cnt: this.theTree.totalItemCount,
      ms: Date.now() - start,
    });
  }

  getTreeData(cnt: number, levels: number) {
    var nodes = [];
    for (var i = 0; i < cnt; i++) {
      nodes.push(this.getNode_(0, i, cnt, levels));
    }
    return nodes;
  }

  private getNode_(level: number, id: number, cnt: number, levels: number) {
    // create node
    var node: any = {
      header: 'Node ' + (level + 1) + '.' + (id + 1),
    };

    // create child nodes
    if (level < levels - 1) {
      node.items = [];
      for (var i = 0; i < cnt; i++) {
        node.items.push(this.getNode_(level + 1, i, cnt, levels));
      }
    }
    return node;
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
