import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';

import { CollectionView, PropertyGroupDescription } from '@mescius/wijmo';
import { FlexGrid, HeadersVisibility } from '@mescius/wijmo.grid';
import { Selector } from '@mescius/wijmo.grid.selector';
import { getData } from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  view = new CollectionView(getData(30));
  grouped = true;
  headers = true;
  selectedItems: any[] = [];
  selector: Selector = null;

  initGrid(grid: FlexGrid) {
    this.setGroups(true);
    this.selector = new Selector(grid, {
      itemChecked: () => {
        this.selectedItems = grid.rows.filter((r) => r.isSelected);
      },
    });
  }
  setGroups(groupsOn: boolean) {
    let groups = this.view.groupDescriptions;
    groups.clear();
    if (groupsOn) {
      groups.push(new PropertyGroupDescription('country'), new PropertyGroupDescription('product'));
    }
    this.grouped = groupsOn;
  }
  setHeaders(headersOn: boolean) {
    let theGrid = this.selector.column.grid;
    theGrid.headersVisibility = headersOn ? HeadersVisibility.All : HeadersVisibility.Column;
    this.selector.column = headersOn ? theGrid.rowHeaders.columns[0] : theGrid.columns[0];
    this.headers = headersOn;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
