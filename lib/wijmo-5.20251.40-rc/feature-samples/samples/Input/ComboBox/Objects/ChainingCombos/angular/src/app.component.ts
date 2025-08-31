import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService, TCity, TCountry } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  countries: wijmo.CollectionView;
  cities: wijmo.CollectionView;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.countries = new wijmo.CollectionView(dataService.getCountries(), {
      currentChanged: (sender: wijmo.CollectionView) => {
        this.cities.refresh(); // apply filter to cities collection
      },
    });
    this.cities = new wijmo.CollectionView(dataService.getCities(), {
      filter: (city: any) => {
        return city.country == this.countries.currentItem.id;
      },
    });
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
