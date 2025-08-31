import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as grid from '@mescius/wijmo.grid';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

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
  data: any[];
  @ViewChild('flexGrid', { static: true }) flexGrid: grid.FlexGrid;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData(5);
  }
  //
  export() {
    gridPdf.FlexGridPdfConverter.export(this.flexGrid, 'FlexGrid.pdf', {
      maxPages: 10,
      documentOptions: {
        header: {
          declarative: {
            text: '\t&[Page]\\&[Pages]',
          },
        },
        footer: {
          declarative: {
            text: '\t&[Page]\\&[Pages]',
          },
        },
      },
      styles: {
        cellStyle: {
          backgroundColor: '#ffffff',
          borderColor: '#c6c6c6',
        },
        altCellStyle: {
          backgroundColor: '#f9f9f9',
        },
        groupCellStyle: {
          backgroundColor: '#dddddd',
        },
        headerCellStyle: {
          backgroundColor: '#eaeaea',
        },
      },
      formatItem: (args: gridPdf.PdfFormatItemEventArgs) => {
        if (args.panel.cellType === grid.CellType.RowHeader) {
          args.data = (args.row + 1).toString();
        } else {
          if (args.panel.cellType === grid.CellType.Cell && args.panel.columns[args.col].binding === 'color') {
            args.style.backgroundColor = args.data;
          }
        }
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
