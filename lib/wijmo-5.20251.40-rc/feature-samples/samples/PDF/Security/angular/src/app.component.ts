import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as pdf from '@mescius/wijmo.pdf';
import '@mescius/wijmo.pdf.security';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule, FormsModule],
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
  drawPdf() {
    this.opts.ended = (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) =>
      pdf.saveBlob(args.blob, 'Document.pdf');
    //
    let doc = new pdf.PdfDocument(this.opts);
    //
    doc.drawText('Demo page.');
    //
    doc.end();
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
