import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjCore from '@mescius/wijmo';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjMultirow from '@mescius/wijmo.grid.multirow';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { DataService, OrdersSlipData, Line } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridMultirowModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('ordersSlip', { static: true }) ordersSlip: wjMultirow.MultiRow;
  data: OrdersSlipData[];
  layoutDefinition: Line[];
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.generateOrdersSlipData();
    this.layoutDefinition = dataService.generateLayoutDef();
  }
  //
  ngAfterViewInit() {
    let cv = <wjCore.CollectionView>this.ordersSlip.collectionView;
    cv.collectionChanged.addHandler((sender: any, e: wjCore.NotifyCollectionChangedEventArgs) => {
      let unitPrice: number, quantity: number;
      if (e.action === wjCore.NotifyCollectionChangedAction.Change && !!e.item) {
        unitPrice = +e.item.unitPrice;
        quantity = +e.item.quantity;
        if (!isNaN(unitPrice) && !isNaN(quantity)) {
          e.item.amount = unitPrice * quantity;
        }
      }
    });
  }
  //
  onExportXlsxClick() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(this.ordersSlip, null, 'OrdersSlip.xlsx');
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
          wjPdf.saveBlob(args.blob, 'OrdersSlip.pdf');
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

    wjGridPdf.FlexGridPdfConverter.draw(this.ordersSlip, doc, null, null, settings);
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
