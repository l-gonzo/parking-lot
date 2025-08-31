import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjNav from '@mescius/wijmo.nav';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule } from '@mescius/wijmo.angular2.nav';

class LazyItem {
  header: string;
  items: any[];
}
//
@Component({
  standalone: true,
  providers: [],
  imports: [WjNavModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  lazyItems: LazyItem[];
  items: any[] = [];
  lazyLoadFunction: Function;
  //
  constructor() {
    this.lazyItems = [
      // start with three lazy-loaded nodes
      { header: 'Lazy Node 1', items: [] },
      { header: 'Lazy Node 2', items: [] },
      { header: 'Lazy Node 3', items: [] },
    ];

    // lazy loading function
    this.lazyLoadFunction = this._lazyLoadFunction.bind(this);
  }

  private _lazyLoadFunction(node: wjNav.TreeNode, callback: Function) {
    setTimeout(function () {
      // simulate http delay
      var result = [
        // simulate result
        { header: 'Another lazy node...', items: [] },
        { header: 'A non-lazy node without children' },
        {
          header: 'A non-lazy node with child nodes',
          items: [{ header: 'hello' }, { header: 'world' }],
        },
      ];
      callback(result); // return result to control
    }, 2500); // 2.5sec http delay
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
