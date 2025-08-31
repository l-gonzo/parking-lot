import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, Inject, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjcXlsx from '@mescius/wijmo.xlsx';
import * as wjcGridXlsx from '@mescius/wijmo.grid.xlsx';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  includeColumnHeader = false;
  customContent = false;
  @ViewChild('flex', { static: true }) flex: wjcGrid.FlexGrid;

  constructor(@Inject(DataService) dataSvc: DataService) {
    this.data = dataSvc.getProductOrders(500);
  }

  initializeFlexSheet(flex: wjcGrid.FlexGrid) {
    let groupNames = ['Product', 'Country', 'Amount'],
      cv = flex.collectionView;

    // start update
    cv.beginUpdate();

    // clear existing groups
    cv.groupDescriptions.clear();

    // add new groups
    for (let i = 0; i < groupNames.length; i++) {
      let propName = groupNames[i].toLowerCase();
      if (propName == 'amount') {
        // group amounts in ranges
        // (could use the mapping function to group countries into continents,
        // names into initials, etc)
        let groupDesc = new wjcCore.PropertyGroupDescription(propName, (item: any, prop: string) => {
          let value = item[prop];
          if (value > 1000) return 'Large Amounts';
          if (value > 100) return 'Medium Amounts';
          if (value > 0) return 'Small Amounts';
          return 'Negative';
        });
        cv.groupDescriptions.push(groupDesc);
      } else if (propName) {
        // group other properties by their specific values
        let groupDesc = new wjcCore.PropertyGroupDescription(propName);
        cv.groupDescriptions.push(groupDesc);
      }
    }

    // done updating
    cv.endUpdate();
  }

  save() {
    wjcGridXlsx.FlexGridXlsxConverter.saveAsync(
      this.flex,
      {
        includeColumnHeaders: this.includeColumnHeader,
        includeStyles: false,
        formatItem: this.customContent ? this._exportFormatItem : null,
      },
      'FlexGrid.xlsx',
    );
  }

  load() {
    let fileInput = <HTMLInputElement>document.getElementById('importFile');
    if (fileInput.files[0]) {
      this.customContent = false;
      wjcGridXlsx.FlexGridXlsxConverter.loadAsync(this.flex, fileInput.files[0], {
        includeColumnHeaders: this.includeColumnHeader,
      });
    }
  }

  private _exportFormatItem(args: wjcGridXlsx.XlsxFormatItemEventArgs) {
    var p = args.panel,
      row = args.row,
      col = args.col,
      xlsxCell = args.xlsxCell,
      cell: HTMLElement;

    if (p.cellType === wjcGrid.CellType.Cell) {
      if (p.columns[col].binding === 'color') {
        if (xlsxCell.value) {
          if (!xlsxCell.style.font) {
            xlsxCell.style.font = {};
          }
          xlsxCell.style.font.color = (<string>xlsxCell.value).toLowerCase();
        }
      } else if (p.columns[col].binding === 'active' && p.rows[row] instanceof wjcGrid.GroupRow) {
        cell = args.getFormattedCell();
        xlsxCell.value = cell.textContent.trim();
        xlsxCell.style.hAlign = wjcXlsx.HAlign.Left;
      }
    }
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
