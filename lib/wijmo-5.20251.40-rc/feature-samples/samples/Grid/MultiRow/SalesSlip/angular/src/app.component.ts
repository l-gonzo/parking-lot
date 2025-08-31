import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjCore from '@mescius/wijmo';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjMultirow from '@mescius/wijmo.grid.multirow';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import * as wjGridFilter from '@mescius/wijmo.grid.filter';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridMultirowModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('salesSlip', { static: true }) salesSlip: wjMultirow.MultiRow;
  items: wjCore.CollectionView;
  cv: wjCore.CollectionView;
  layoutDefinition: any;
  currentDescription: string;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.items = new wjCore.CollectionView(dataService.getSalesSlip(20));
    this.items.pageSize = 5;
    this.layoutDefinition = dataService.generateLayoutDef();
  }
  //
  ngAfterViewInit() {
    let filter = new wjGridFilter.FlexGridFilter(this.salesSlip);
    this.cv = <wjCore.CollectionView>this.salesSlip.collectionView;
    this._currentPageChanged();
    this.cv.pageChanged.addHandler(() => {
      this._currentPageChanged();
    });
    this.cv.collectionChanged.addHandler((sender: any, e: wjCore.NotifyCollectionChangedEventArgs) => {
      let unitPrice: number, profitUnitPrice: number, quantity: number;
      if (e.action === wjCore.NotifyCollectionChangedAction.Change && !!e.item) {
        unitPrice = +e.item.unitPrice;
        profitUnitPrice = +e.item.profitUnitPrice;
        quantity = +e.item.quantity;
        if (!isNaN(quantity)) {
          if (!isNaN(unitPrice)) {
            e.item.salesAmount = unitPrice * quantity;
          }
          if (!isNaN(profitUnitPrice)) {
            e.item.totalProfit = profitUnitPrice * quantity;
          }
          if (!isNaN(unitPrice) && !isNaN(profitUnitPrice)) {
            e.item.profitRate = e.item.totalProfit / e.item.salesAmount;
          }
        }
      } else if (e.action === wjCore.NotifyCollectionChangedAction.Reset) {
        this._currentPageChanged();
      }
    });
  }
  //
  onGotoPageClick(command: string) {
    let cv = this.cv;
    if (command === 'first') {
      cv.moveToFirstPage();
    } else if (command === 'previous') {
      cv.moveToPreviousPage();
    } else if (command === 'next') {
      cv.moveToNextPage();
    } else if (command === 'last') {
      cv.moveToLastPage();
    }
  }
  //
  onExportXlsxClick() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(this.salesSlip, null, 'SalesSlip.xlsx');
  }
  //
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
          wjPdf.saveBlob(args.blob, 'SalesSlip.pdf');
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

    wjGridPdf.FlexGridPdfConverter.draw(this.salesSlip, doc, null, null, settings);
    doc.end();
  }
  //
  private _currentPageChanged() {
    let cv = this.cv;
    let curr = wjCore.format('{current:n0} / {count:n0}', {
      current: cv.pageIndex + 1,
      count: cv.pageCount,
    });
    this.currentDescription = curr;
    if (cv.pageIndex === 0) {
      document.querySelector('#first').setAttribute('disabled', 'true');
      document.querySelector('#previous').setAttribute('disabled', 'true');
    } else {
      document.querySelector('#first').removeAttribute('disabled');
      document.querySelector('#previous').removeAttribute('disabled');
    }
    if (cv.pageIndex === cv.pageCount - 1) {
      document.querySelector('#last').setAttribute('disabled', 'true');
      document.querySelector('#next').setAttribute('disabled', 'true');
    } else {
      document.querySelector('#last').removeAttribute('disabled');
      document.querySelector('#next').removeAttribute('disabled');
    }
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
