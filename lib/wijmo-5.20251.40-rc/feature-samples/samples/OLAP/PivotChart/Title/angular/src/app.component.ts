import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjOlap from '@mescius/wijmo.olap';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('pivotChart', { static: true }) pivotChart: wjOlap.PivotChart;
  ngChart: wjOlap.PivotEngine;
  chartTypes: string[];
  showLegendOptions: string[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ngChart = new wjOlap.PivotEngine({
      itemsSource: dataService.getData(), // raw data
      valueFields: ['Amount'], // summarize amounts
      rowFields: ['Buyer', 'Type'], // by buyer and type
    });

    this.ngChart.fields.getField('Amount').format = 'c0';
    //
    this.chartTypes = 'Column,Bar,Line,Area,Pie'.split(',');
    this.showLegendOptions = 'Auto,Always,Never'.split(',');
  }
  //
  onShowTitleClick(e: MouseEvent) {
    this.pivotChart.showTitle = (e.target as HTMLInputElement).checked;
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
