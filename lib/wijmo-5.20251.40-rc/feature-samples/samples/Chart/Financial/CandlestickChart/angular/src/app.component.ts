import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  palette: string[];
  tooltip: string;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.tooltip =
      '<b>{date:MMM dd}</b><br/>' +
      '<table>' +
      '<tr><td>high</td><td>{high:c}</td><tr/>' +
      '<tr><td>low</td><td>{low:c}</td><tr/>' +
      '<tr><td>open</td><td>{open:c}</td><tr/>' +
      '<tr><td>close</td><td>{close:c}</td><tr/>' +
      '</table>';
    this.palette = [
      'rgba(70,107,176,1)',
      'rgba(200,180,34,1)',
      'rgba(20,136,110,1)',
      'rgba(181,72,54,1)',
      'rgba(110,89,68,1)',
      'rgba(139,56,114,1)',
      'rgba(115,178,43,1)',
      'rgba(184,115,32,1)',
      'rgba(20,20,20,1)',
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
