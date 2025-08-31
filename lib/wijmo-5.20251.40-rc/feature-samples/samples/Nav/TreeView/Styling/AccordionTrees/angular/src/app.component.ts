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
  msg: string = 'Ready';
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  ngAfterViewInit() {
    var self = this;
    self.theTree.hostElement.addEventListener('click', function (e: MouseEvent) {
      if ((e.target as HTMLElement).tagName == 'A') {
        self.msg = wjCore.format('Navigating to <b>** {href} **</b>', e.target);
        e.preventDefault();
      }
    });
  }
  //
  onCustomCssClick(e: MouseEvent) {
    wjCore.toggleClass(this.theTree.hostElement, 'accordion', (e.target as HTMLInputElement).checked);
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
