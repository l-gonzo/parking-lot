import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService, TDataItem } from './app.data';
import { isArray, CollectionView } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [FormsModule, WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: CollectionView;
  palette: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = this._getRandomPalette();
  }
  //
  updateData() {
    let view = this.data;
    //
    view.deferUpdate(() => {
      view.items.forEach((item: TDataItem) => {
        item.sales += (Math.random() - 0.5) * 0.5 * item.sales;
      });
    });
  }
  //
  private _getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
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
