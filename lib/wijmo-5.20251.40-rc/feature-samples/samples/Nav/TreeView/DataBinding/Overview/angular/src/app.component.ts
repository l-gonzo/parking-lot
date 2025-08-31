import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjCore from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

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
export class AppComponent {
  data: any[];
  selectionInnerHtml: string;
  clickInnerHtml: string;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }

  selectedItemChanged(s: WjTreeView) {
    this.selectionInnerHtml = wjCore.format('You selected item <b>{header}</b>.', s.selectedItem);
  }

  itemClicked(s: WjTreeView) {
    this.clickInnerHtml = wjCore.format('You clicked item <b>{header}</b>.', s.selectedItem);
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
