import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjMultirow from '@mescius/wijmo.grid.multirow';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { DataService, OrderDetails, Line } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridMultirowModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('orderDetail', { static: true }) orderDetail: wjMultirow.MultiRow;
  data: OrderDetails[];
  layoutDefinition: Line[];
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getOrderDetail(5);
    this.layoutDefinition = dataService.generateLayoutDef();
  }
  onExportXlsxClick() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(this.orderDetail, null, 'OrderDetail.xlsx');
  }

  onExportPdfClick() {
    let doc = new wjPdf.PdfDocument({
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
        ended: function (sender: wjPdf.PdfDocument, args: wjPdf.PdfDocumentEndedEventArgs) {
          wjPdf.saveBlob(args.blob, 'OrderDetail.pdf');
        },
      }),
      settings = {
        styles: {
          cellStyle: {
            backgroundColor: '#ffffff',
            borderColor: '#c6c6c6',
          },
          altCellStyle: {
            backgroundColor: '#C0FFC0',
          },
          headerCellStyle: {
            backgroundColor: '#eaeaea',
          },
        },
      };

    wjGridPdf.FlexGridPdfConverter.draw(this.orderDetail, doc, null, null, settings);
    doc.end();
  }
}
//\\

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
