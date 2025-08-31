import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, OnInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import { WjInputModule } from '@mescius/wijmo.angular2.input';

import { CellMaker } from '@mescius/wijmo.grid.cellmaker';
import { ComboBox } from '@mescius/wijmo.input';
import { SortDescription } from '@mescius/wijmo';
import { FlexGrid, DataMap } from '@mescius/wijmo.grid';
import { FlexGridFilter } from '@mescius/wijmo.grid.filter';
import * as dataService from './app.data';

//
@Component({
  standalone: true,
  providers: [],
  imports: [WjGridModule, BrowserModule, WjGridModule, WjInputModule, WjGridFilterModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements OnInit {
  //columns definition
  initialCols = [
    { header: 'ID', binding: 'id' },
    {
      header: 'Country',
      binding: 'country',
      width: 200,
    },
    {
      header: 'Products',
      binding: 'products',
      width: 200,
    },
    { header: 'Downloads', binding: 'downloads' },
    { header: 'Button CellMaker', binding: 'button', width: 200 },
  ];
  dataMaps: { [key: string]: DataMap } = {};
  editors: { [key: string]: ComboBox } = {};
  templates: { [key: string]: any } = {};
  tempButtons: { [key: string]: any } = {};

  @ViewChild('flexGrid', { static: true }) flexGrid: FlexGrid;
  @ViewChild('filter', { static: true }) filter: FlexGridFilter;
  data: any;
  // DataSvc will be passed by derived classes
  constructor() {
    this.data = dataService.getData();
  }

  ngOnInit(): void {
    this.initializeDataMaps();
    this.initializeEditors();
    this.initializeTemplates();
  }

  private initializeDataMaps(): void {
    const map = new DataMap(dataService.getCountries(), 'id', 'name');
    this.dataMaps['country'] = map;
    // Add other data maps if needed
  }

  private initializeEditors(): void {
    const comboBox = new ComboBox(document.createElement('div'), {
      itemsSource: dataService.getProducts(),
      selectedValuePath: 'id',
      displayMemberPath: 'name',
    });
    this.editors['products'] = comboBox;
    // Add other editors if needed
  }

  private initializeTemplates(): void {
    this.tempButtons['button'] = CellMaker.makeButton({
      text: '<b>${item.products}</b> Button',
      click: (e: Event, ctx: any) => {
        alert('Button clicked: ' + ctx.item.id);
      },
    });
    // Add other templates if needed
  }

  hasTemplate(binding: string): boolean {
    return binding === 'downloads';
  }

  getDataMap(binding: string): DataMap | undefined {
    return this.dataMaps[binding];
  }

  getEditor(binding: string): ComboBox | undefined {
    return this.editors[binding];
  }

  getTemp(binding: string): any {
    return this.tempButtons[binding];
  }

  getTemplate(binding: string, cellCtx: any): any {
    if (binding === 'downloads') {
      return cellCtx.item.downloads > 10000
        ? { html: `<span class="high-val">${cellCtx.item[binding]}</span>` }
        : { html: `<span class="low-val">${cellCtx.item[binding]}</span>` };
    }
    return undefined;
  }
  //
  saveLayout() {
    var state = {
      columns: this.flexGrid.columnLayout,
      filterDefinition: this.filter.filterDefinition,
      sortDescriptions: this.flexGrid.collectionView.sortDescriptions.map(function (sortDesc) {
        return { property: sortDesc.property, ascending: sortDesc.ascending };
      }),
    };
    localStorage['GridStateAngular'] = JSON.stringify(state);
  }
  //
  restoreLayout() {
    var json = localStorage['GridStateAngular'];
    if (json) {
      var state = JSON.parse(json);
      //
      // restore column layout
      let columnsArr = JSON.parse(state.columns).columns;
      this.initialCols = columnsArr;

      // restore filter definitions
      setTimeout(() => {
        this.filter.filterDefinition = state.filterDefinition;
      }); //delay to let columns render first properly

      // restore sort state
      var view = this.flexGrid.collectionView;
      view.deferUpdate(function () {
        view.sortDescriptions.clear();
        for (var i = 0; i < state.sortDescriptions.length; i++) {
          var sortDesc = state.sortDescriptions[i];
          view.sortDescriptions.push(new SortDescription(sortDesc.property, sortDesc.ascending));
        }
      });
    }
  }
}
//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
