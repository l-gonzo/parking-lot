import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjInput from '@mescius/wijmo.input';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [FormsModule, WjInputModule, WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  chartTypeData: string[];
  chartType: string;
  stepPositionData: string[];
  stepPosition: string;
  //
  // references control in the view
  @ViewChild('theChart', { static: true }) theChart: wjChart.FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.chartTypeData = dataService.getChartTypeData();
    this.chartType = 'Step';
    this.stepPositionData = dataService.getStepPositionData();
    this.stepPosition = 'Center';
  }
  //
  ngAfterViewInit() {
    this.theChart.options = {
      step: {
        position: 'center',
      },
    };
  }
  stepPositionChanged(combo: wjInput.ComboBox) {
    this.theChart.options.step.position = combo.text.toLowerCase();
    this.theChart.refresh();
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
