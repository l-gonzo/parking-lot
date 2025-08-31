import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { DataService } from './app.data';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGaugeModule, WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  gifCtx = {
    loading: false,
    data: <any>null,
  };
  //
  gaugeCtx = {
    loading: false,
    data: <any>null,
    progress: 0,
    interval: <any>null,
  };
  //
  constructor(@Inject(DataService) private dataService: DataService) {}
  //
  loadDataGif() {
    this.gifCtx.loading = true;
    this.dataService.getData((data) => {
      this.gifCtx.data = data;
      this.gifCtx.loading = false;
    }, 3000);
  }
  //
  loadDataGauge() {
    clearInterval(this.gaugeCtx.interval);
    //
    this.gaugeCtx.loading = true;
    this.gaugeCtx.progress = 0;
    this.gaugeCtx.interval = setInterval(() => {
      this.gaugeCtx.progress = (this.gaugeCtx.progress + 1) % 100;
    }, 50);
    //
    this.dataService.getData((data) => {
      clearInterval(this.gaugeCtx.interval);
      this.gaugeCtx.data = data;
      this.gaugeCtx.loading = false;
    }, 3000);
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
