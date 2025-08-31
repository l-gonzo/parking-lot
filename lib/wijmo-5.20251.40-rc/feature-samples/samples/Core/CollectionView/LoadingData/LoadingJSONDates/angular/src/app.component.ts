import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { DataService } from './app.data';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  dataBad: any;
  dataGood: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    // Start with some data encoded as JSON (as it would arrive from a server)
    let json = dataService.getData();
    //
    // Decode the data
    // No special parsing for dates, the date field will contain strings
    this.dataBad = JSON.parse(json);
    //
    // Decode the data
    // Use with a Date reviver to restore date fields
    this.dataGood = JSON.parse(json, (key, value) => {
      if (typeof value === 'string') {
        // Parse dates saved as JSON-strings
        let m = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2}(?:\.\d*)?)Z$/);
        if (m) {
          return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]));
        }
        //
        // Parse dates saved as OData-style strings
        m = value.match(/^\/Date\((\d+)\)$/);
        if (m) {
          return new Date(parseInt(m[1]));
        }
      }
      return value;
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
