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
  @ViewChild('freezeMultirow', { static: true }) freezeMultirow: wjMultirow.MultiRow;
  orders: any;
  layoutDefinition: any;
  textContent: string;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    let data = dataService.getData();
    this.orders = data.orders;
    this.layoutDefinition = data.ldTwoLines;
    this.textContent = 'Freeze';
  }
  //
  onFreezeClick() {
    this.freezeMultirow.frozenColumns = this.freezeMultirow.frozenColumns ? 0 : 2;
    this.freezeMultirow.frozenRows = this.freezeMultirow.frozenRows ? 0 : 2;
    this.textContent = this.freezeMultirow.frozenRows == 0 ? 'Freeze' : 'Unfreeze';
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
