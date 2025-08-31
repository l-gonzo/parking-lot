import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';

import { CellMaker } from '@mescius/wijmo.grid.cellmaker';
import { CollectionView } from '@mescius/wijmo';
import { getData, getCountries } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // data
  data = new CollectionView(getData(1000), {
    getError: (item: any, prop: string) => {
      if (prop == 'rating') {
        if (item.rating < 0 || item.rating > 5) {
          return 'Ratings should be between zero and five.';
        }
      }
      return null; // no errors
    },
  });
  countries = getCountries();

  // templates
  tplRating = CellMaker.makeRating({
    range: [0, 5],
    label: 'Edit Product Rating',
  });
  tplRatingReadOnly = CellMaker.makeRating({
    range: [0, 5],
    label: 'See Product Rating',
  });
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
