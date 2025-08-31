import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  countries: string[];
  data: wjcCore.CollectionView;
  customTopLeft = true;
  customRowHeader = true;
  customRowHeaderEdit = true;
  customCell = true;
  customCellEdit = true;
  customColumnHeader = true;
  customGroupHeader = true;
  customGroup = true;
  customColumnFooter = true;
  customBottomLeft = true;
  highlightDownloads = true;
  //
  @ViewChild('grid', { static: true }) grid: wjcGrid.FlexGrid;
  //
  constructor(@Inject(DataService) dataSvc: DataService) {
    this.countries = dataSvc.getCountries();
    this.data = dataSvc.getCv(dataSvc.getData());
  }
  //
  ngAfterViewInit() {
    if (this.grid) {
      this.grid.columnFooters.rows.push(new wjcGrid.GroupRow());
    }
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
