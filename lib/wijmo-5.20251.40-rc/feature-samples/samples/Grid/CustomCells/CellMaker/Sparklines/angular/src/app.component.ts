import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';

import { CellMaker, SparklineType, SparklineMarkers } from '@mescius/wijmo.grid.cellmaker';
import { getData, getCountries } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // data
  data = getData(1000);
  countries = getCountries();

  // templates
  tplSparkLine = CellMaker.makeSparkline({
    markers: SparklineMarkers.High | SparklineMarkers.Low,
    label: '${item.country} sales history line chart',
  });
  tplSparkColumn = CellMaker.makeSparkline({
    type: SparklineType.Column,
    markers: SparklineMarkers.High | SparklineMarkers.Low,
    label: '${item.country} sales history column chart',
  });
  tplSparkWinLoss = CellMaker.makeSparkline({
    type: SparklineType.WinLoss,
    markers: SparklineMarkers.Negative,
    label: '${item.country} sales history win/loss chart',
  });
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
