import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { CollectionView, DateTime } from '@mescius/wijmo';
import '@mescius/wijmo.input';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = new CollectionView(this._getData(), {
    getError: (item: any, prop: string, parsing: boolean) => {
      // parsing errors
      if (parsing) {
        switch (prop) {
          case 'country':
            return 'Please select a country from the list.';
          case 'date':
            return 'Please enter a date in the format "M/d/yyyy".';
          default:
            return 'Please enter a number.';
        }
      }

      // data errors
      if (prop == 'sales' && item.sales < 0) {
        return 'Sales cannot be negative!';
      }
      if (prop == 'expenses' && item.expenses < 0) {
        return 'Expenses cannot be negative!';
      }

      // no errors
      return null;
    },
  });
  countries = this._getCountries();

  private _getCountries(): string[] {
    return 'US,Germany,UK,Japan,Sweden,Norway,Denmark'.split(',');
  }
  private _getData(): any[] {
    let countries = this._getCountries(),
      today = new Date(),
      data = [];
    for (let i = 0; i < countries.length; i++) {
      data.push({
        id: i,
        country: countries[i],
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        date: DateTime.addDays(today, -Math.random() * 360),
        overdue: (i + 1) % 4 == 0,
      });
    }
    return data;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
