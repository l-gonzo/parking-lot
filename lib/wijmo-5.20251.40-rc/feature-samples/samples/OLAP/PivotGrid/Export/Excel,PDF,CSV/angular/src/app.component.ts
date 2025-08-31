import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import * as wjPdf from '@mescius/wijmo.pdf';
import { saveFile } from '@mescius/wijmo';
import { CellRange } from '@mescius/wijmo.grid';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('grid', { static: true }) pivotGrid: wjOlap.PivotGrid;
  ng: wjOlap.PivotEngine;

  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new wjOlap.PivotEngine({
      itemsSource: dataService.getData(1000), // raw data
      valueFields: ['Amount'], // summarize amounts
      rowFields: ['Buyer', 'Type'], // by buyer and Type
      showRowTotals: 'Subtotals',
      showColumnTotals: 'Subtotals',
    });
    this.ng.fields.getField('Amount').format = 'c0';
    this.ng.fields.getField('Date').format = 'yyyy';
  }

  export(docType: string) {
    if (docType === 'csv') {
      let grid = this.pivotGrid,
        rng = new CellRange(0, 0, grid.rows.length - 1, grid.columns.length - 1),
        csv = grid.getClipString(rng, true, true, true); // save CSV with column and row headers
      saveFile(csv, 'PivotGrid.csv');
    } else if (docType === 'xlsx') {
      // create book with current view
      let book = wjGridXlsx.FlexGridXlsxConverter.saveAsync(this.pivotGrid, {
        includeColumnHeaders: true,
        includeRowHeaders: true,
      });
      book.sheets[0].name = 'PivotGrid';

      // save the book
      book.saveAsync('PivotGrid.xlsx');
    } else if (docType === 'pdf') {
      wjGridPdf.FlexGridPdfConverter.export(this.pivotGrid, 'PivotGrid.pdf', {
        maxPages: 10,
        scaleMode: wjGridPdf.ScaleMode.PageWidth,
        documentOptions: {
          compress: true,
          header: { declarative: { text: '\t&[Page] of &[Pages]' } },
          footer: { declarative: { text: '\t&[Page] of &[Pages]' } },
          info: { author: 'MESCIUS', title: 'PivotGrid' },
        },
        styles: {
          cellStyle: { backgroundColor: '#ffffff', borderColor: '#c6c6c6' },
          altCellStyle: { backgroundColor: '#f9f9f9' },
          groupCellStyle: { backgroundColor: '#dddddd' },
          headerCellStyle: { backgroundColor: '#eaeaea' },
        },
      });
    } else if (docType === 'pdfdoc') {
      // create the document
      let doc = new wjPdf.PdfDocument({
        compress: true,
        header: { declarative: { text: '\t&[Page]\\&[Pages]' } },
        ended: function (sender: wjPdf.PdfDocument, args: wjPdf.PdfDocumentEndedEventArgs) {
          wjPdf.saveBlob(args.blob, 'PivotGridDoc.pdf');
        },
      });

      // add some content
      doc.drawText('This is a PivotGrid control:');

      // add the grid (400pt wide)
      wjGridPdf.FlexGridPdfConverter.draw(this.pivotGrid, doc, 400);

      // finish document
      doc.end();
    }
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
