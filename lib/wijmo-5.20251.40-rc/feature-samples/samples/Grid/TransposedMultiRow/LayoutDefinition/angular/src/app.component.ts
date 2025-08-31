import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { WjGridTransposedmultirowModule } from '@mescius/wijmo.angular2.grid.transposedmultirow';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjXlsx from '@mescius/wijmo.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import { TransposedMultiRow } from '@mescius/wijmo.grid.transposedmultirow';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [BrowserModule, WjInputModule, WjGridMultirowModule, WjGridTransposedmultirowModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  orders: any;
  layoutDefs: any;
  currentLayout: any;
  //
  @ViewChild('trnMultirow', { static: true }) trnMultirow: TransposedMultiRow;
  //
  constructor(@Inject(DataService) dataService: DataService) {
    let appData = dataService.getData();
    this.orders = appData.orders;
    this.layoutDefs = appData.layoutDefs;
    this.currentLayout = appData.layoutDefs.currentItem;
  }

  exportToExcel() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(
      this.trnMultirow,
      {
        includeRowHeaders: true,
      },
      'FlexGrid.xlsx',
    );
  }

  exportToPdf() {
    wjGridPdf.FlexGridPdfConverter.export(this.trnMultirow, 'FlexGrid.pdf', {
      documentOptions: {
        pageSettings: {
          layout: wjPdf.PdfPageOrientation.Landscape,
        },
      },
      scaleMode: wjGridPdf.ScaleMode.ActualSize,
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
