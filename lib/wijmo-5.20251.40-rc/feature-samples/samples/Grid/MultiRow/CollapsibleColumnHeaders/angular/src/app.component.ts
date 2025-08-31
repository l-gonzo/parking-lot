import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjInput from '@mescius/wijmo.input';
import * as wjMultirow from '@mescius/wijmo.grid.multirow';
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridMultirowModule, WjInputModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('chMultirow', { static: true }) chMultirow: wjMultirow.MultiRow;
  @ViewChild('cbCollapsedHeaders', { static: true }) cbCollapsedHeaders: wjInput.ComboBox;
  orders: any;
  threeLines: any;
  cbCollapsedHeadersSource: any;
  //
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    let appData = dataService.getData();
    this.orders = appData.orders;
    this.threeLines = appData.ldThreeLines;
    this.cbCollapsedHeadersSource = [
      { name: 'true', value: true },
      { name: 'false', value: false },
      { name: 'null', value: null },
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
