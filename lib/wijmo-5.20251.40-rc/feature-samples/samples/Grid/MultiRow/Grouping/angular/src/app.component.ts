import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjMultirow from '@mescius/wijmo.grid.multirow';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridMultirowModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('groupMultirow', { static: true }) groupMultirow: wjMultirow.MultiRow;
  groupedOrders: any;
  threeLines: any;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    let appData = dataService.getData();
    this.groupedOrders = appData.groupedOrders;
    this.threeLines = appData.ldThreeLines;
  }
  //
  onShowGroupClick(e: MouseEvent) {
    this.groupMultirow.showGroups = (<HTMLInputElement>e.target).checked;
  }
  //
  onCollapseClick() {
    this.groupMultirow.collapseGroupsToLevel(0);
  }
  //
  onExpandClick() {
    this.groupMultirow.collapseGroupsToLevel(10);
  }
}

//\\

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
