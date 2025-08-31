import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData(200);
  }

  initializeGrid(flex: wjcGrid.FlexGrid) {
    // create tooltip to show the cell notes
    let tooltip = new wjcCore.Tooltip();

    // add/update the cell notes (grid's lazyRender property must be set to false)
    flex.formatItem.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) => {
      if (e.panel == s.cells) {
        let item = s.rows[e.row].dataItem,
          binding = s.columns[e.col].binding,
          note = item.notes ? item.notes[binding] : null;
        wjcCore.toggleClass(e.cell, 'wj-has-notes', note != null);
        if (note != null) {
          tooltip.setTooltip(e.cell, '<b>Note:</b><br/>' + note);
        }
      }
    });

    // clear all tooltips when updating the view
    flex.updatingView.addHandler(() => {
      tooltip.dispose();
    });
  }

  private _getData(cnt: number) {
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];

    // create the data
    for (let i = 0; i < cnt; i++) {
      data.push({
        country: countries[i % countries.length],
        active: i % 5 != 0,
        downloads: Math.round(Math.random() * 200000),
        sales: Math.random() * 100000,
        expenses: Math.random() * 50000,
      });
    }

    // add some notes
    for (let i = 0; i < data.length; i++) {
      let item: any = data[i],
        notes: any = {};
      if (item.sales < 5000) {
        notes.sales = "What's going on in <b>" + item.country + '</b>?';
      }
      if (item.downloads < 20000) {
        notes.downloads = 'Too few downloads, check adwords...';
      }
      if (item.expenses > 40000) {
        notes.expenses = "We're spending too much here!";
      }
      if (item.country == countries[0] && !item.active) {
        notes.country = "Why isn't this active?";
      }
      if (Object.keys(notes).length) {
        item.notes = notes;
      }
    }

    // done
    return data;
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
