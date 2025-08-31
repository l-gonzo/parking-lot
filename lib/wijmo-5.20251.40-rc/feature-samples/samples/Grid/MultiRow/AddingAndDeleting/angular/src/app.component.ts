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
  @ViewChild('adMultirow', { static: true }) adMultirow: wjMultirow.MultiRow;
  newOrders: any;
  threeLines: any;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    let appData = dataService.getData();
    this.newOrders = appData.addNewOrders;
    this.threeLines = appData.ldThreeLines;
  }
  onAllNewClick(e: MouseEvent) {
    this.adMultirow.allowAddNew = (<HTMLInputElement>e.target).checked;
  }

  onAllDeleteClick(e: MouseEvent) {
    this.adMultirow.allowDelete = (<HTMLInputElement>e.target).checked;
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
