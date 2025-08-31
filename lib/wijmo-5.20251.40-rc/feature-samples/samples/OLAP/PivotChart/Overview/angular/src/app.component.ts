import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjOlap from '@mescius/wijmo.olap';
import * as wjInput from '@mescius/wijmo.input';
import '@mescius/wijmo.chart.render';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, WjInputModule, BrowserModule],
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
  onChartTypeChanged(s: wjInput.ComboBox) {
    this.pivotChart.chartType = wjOlap.PivotChartType[s.text];
  }
  //
  onShowLegendOptionChanged(s: wjInput.ComboBox) {
    this.pivotChart.showLegend = wjOlap.LegendVisibility[s.text];
  }
  //
  onChartTitleClick(e: MouseEvent) {
    this.pivotChart.showTitle = (e.target as HTMLInputElement).checked;
  }
  //
  onExportClick(e: MouseEvent) {
    if (e.target instanceof HTMLButtonElement) {
      this.pivotChart.saveImageToFile('FlexChart.' + e.target.textContent.trim());
    }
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
