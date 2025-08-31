import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjCore from '@mescius/wijmo';
//
import '@angular/compiler';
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
    var tree = this.theTree;
    tree.selectedItem = this.data[0];
    // create checkboxes for the main properties
    var props = this.dataService.getOptions(),
      host = document.getElementById('properties'),
      tpl = '<label><input id="{prop}" type="checkbox"> {prop}</label>';
    props.forEach(function (prop) {
      var el = wjCore.createElement(tpl.replace(/\{prop\}/g, prop), host);
      el.querySelector('input').checked = tree[prop];
    });

    host.addEventListener('click', function (e: MouseEvent) {
      if (e.target instanceof HTMLInputElement) {
        tree[e.target.id] = e.target.checked;
      }
    });
  }
  //
  onTreeCollapsedLoadedItems() {
    this.theTree.collapseToLevel(0);
  }
  //
  onTreeExpandedLoadedItems() {
    this.theTree.collapseToLevel(100000);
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
