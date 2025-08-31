import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartFinanceModule } from '@mescius/wijmo.angular2.chart.finance';
import { DataService } from './app.data';
import * as core from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.input';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjChartFinance from '@mescius/wijmo.chart.finance';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, WjChartFinanceModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  comboData: any[];
  item: string;
  selectedSymbol: string;
  options: any;
  style: any;
  altStyle: any;
  title: string;
  @ViewChild('theChart', { static: true }) theChart: wjChartFinance.FinancialChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.comboData = dataService.getSymbols();
    this.selectedSymbol = this.comboData[0].symbol;
    this.setDataSource();
    this.title = 'Line Break';
    this.options = {
      lineBreak: {
        newLineBreaks: 3,
      },
    };
    this.style = {
      stroke: 'rgb(136, 189, 230)',
      fill: 'rgba(136, 189, 230, 0.701961)',
    };
    this.altStyle = {
      stroke: 'rgb(136, 189, 230)',
      fill: 'transparent',
    };
  }
  //
  tooltip(ht: wjChart.HitTestInfo) {
    var date = ht.item && ht.item.date ? ht.item.date : null,
      content = '';
    //
    if (core.isDate(date)) {
      date = core.Globalize.formatDate(date, 'MM/dd/yy');
    }
    if (ht && ht.item) {
      content =
        '<b>' +
        ht.name +
        '</b><br/>' +
        'Date: ' +
        date +
        '<br/>' +
        'Open: ' +
        core.Globalize.format(ht.item.open, 'n2') +
        '<br/>' +
        'High: ' +
        core.Globalize.format(ht.item.high, 'n2') +
        '<br/>' +
        'Low: ' +
        core.Globalize.format(ht.item.low, 'n2') +
        '<br/>' +
        'Close: ' +
        core.Globalize.format(ht.item.close, 'n2') +
        '<br/>' +
        'Volume: ' +
        core.Globalize.format(ht.item.volume, 'n0');
    }
    return content;
  }
  //
  selectedSymbolChanged() {
    this.setDataSource();
  }
  getSeriesName() {
    const found = this.comboData.find(item => item.symbol === this.selectedSymbol.toLowerCase());
    return found ? found.name : this.selectedSymbol.toUpperCase();
  };  
  //
  optionChanged() {
    if (this.theChart) {
      this.theChart.invalidate();
    }
  }
  //
  linesChanged(input: wjInput.InputNumber) {
    if (input.value < input.min || (input.max && input.value > input.max)) {
      return;
    }
    if (this.theChart) {
      this.theChart.invalidate();
    }
  }
  //
  private setDataSource() {
    var symbol = this.selectedSymbol;
    this.data = this.dataService.getData(symbol);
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
