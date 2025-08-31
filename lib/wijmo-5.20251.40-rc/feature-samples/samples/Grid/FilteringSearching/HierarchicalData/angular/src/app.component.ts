import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { FlexGrid, GroupRow } from '@mescius/wijmo.grid';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  constructor() {
    this.data = this._getData();
  }

  @ViewChild('flex', { static: true }) flex: FlexGrid;
  @ViewChild('filter', { static: true }) filter: any;

  applyHierarchicalFilter() {
    let filter = this.filter.nativeElement.value.toLowerCase(),
      grid = this.flex,
      rows = grid.rows;
    for (let i = 0; i < rows.length; i++) {
      let row = rows[i] as GroupRow,
        state = row.dataItem,
        rng = row.getCellRange();

      // handle states (level 0)
      if (row.level == 0) {
        // check if the state name matches the filter
        let stateVisible = state.name.toLowerCase().indexOf(filter) >= 0;
        if (stateVisible) {
          // it does, so show the state and all its cities
          for (let j = rng.topRow; j <= rng.bottomRow; j++) {
            rows[j].visible = true;
          }
        } else {
          // it does not, so check the cities
          for (let j = rng.topRow + 1; j <= rng.bottomRow; j++) {
            let city = rows[j].dataItem,
              cityVisible = city.name.toLowerCase().indexOf(filter) >= 0;
            rows[j].visible = cityVisible;
            stateVisible = stateVisible || cityVisible;
          }

          // if at least one city is visible, the state is visible
          rows[i].visible = stateVisible;
        }

        // move on to the next group
        i = rng.bottomRow;
      }
    }
  }

  private _getData() {
    return [
      {
        name: 'Washington',
        type: 'state',
        population: 6971,
        cities: [
          { name: 'Seattle', type: 'city', population: 652 },
          { name: 'Spokane', type: 'city', population: 210 },
        ],
      },
      {
        name: 'Oregon',
        type: 'state',
        population: 3930,
        cities: [
          { name: 'Portland', type: 'city', population: 609 },
          { name: 'Eugene', type: 'city', population: 159 },
        ],
      },
      {
        name: 'California',
        type: 'state',
        population: 38330,
        cities: [
          { name: 'Los Angeles', type: 'city', population: 3884 },
          { name: 'San Diego', type: 'city', population: 1356 },
          { name: 'San Francisco', type: 'city', population: 837 },
        ],
      },
    ];
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
