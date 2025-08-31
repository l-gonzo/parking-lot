import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ViewChild, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) dataSvc: DataService) {
    this.data = dataSvc.getData();
  }

  @ViewChild('flex', { static: true }) flex: wjcGrid.FlexGrid;

  gridGetFocus() {
    this.flex.focus();
  }

  showCustomMarquee(e: Event) {
    wjcCore.toggleClass(this.flex.hostElement, 'customMarquee', (<HTMLInputElement>e.target).checked);
    this.flex.invalidate();
    this.flex.focus();
  }

  highlightActive(e: Event) {
    wjcCore.toggleClass(this.flex.hostElement, 'highlightActive', (<HTMLInputElement>e.target).checked);
    this.flex.focus();
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
