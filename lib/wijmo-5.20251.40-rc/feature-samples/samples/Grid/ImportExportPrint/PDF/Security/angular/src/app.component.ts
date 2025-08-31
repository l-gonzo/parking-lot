import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as grid from '@mescius/wijmo.grid';
import * as pdf from '@mescius/wijmo.pdf';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import '@mescius/wijmo.pdf.security';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { DataService } from './app.data';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  PdfVersionEnum = pdf.PdfVersion;
  PdfPrintPermissionEnum = pdf.PdfPrintPermission;
  //
  opts: pdf.IPdfDocumentOptions = {
    userPassword: undefined,
    ownerPassword: undefined,
    version: pdf.PdfVersion.v1_3,
    permissions: {
      annotating: false,
      contentAccessibility: false,
      copying: false,
      documentAssembly: false,
      fillingForms: false,
      modifying: false,
      printing: pdf.PdfPrintPermission.NotAllowed,
    },
  };
  //
  data: any[];
  @ViewChild('flexGrid', { static: true }) flexGrid: grid.FlexGrid;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData(10);
  }
  //
  export() {
    window.console.log(this.opts);
    let settings: gridPdf.IFlexGridExportSettings = {
      documentOptions: this.opts,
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
    };
    //
    gridPdf.FlexGridPdfConverter.export(this.flexGrid, 'FlexGrid.pdf', settings);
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
