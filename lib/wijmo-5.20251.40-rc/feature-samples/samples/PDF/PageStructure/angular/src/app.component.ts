import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as pdf from '@mescius/wijmo.pdf';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
//
@Component({
  standalone: true,
  imports: [BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  export() {
    let doc = new pdf.PdfDocument({
      pageSettings: {
        layout: pdf.PdfPageOrientation.Portrait,
        size: pdf.PdfPageSize.Letter,
        margins: {
          left: 72,
          top: 72,
          right: 72,
          bottom: 72,
        },
      },
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'Document.pdf'),
    });
    //
    // stroke areas
    doc.header.paths.rect(0, 0, doc.header.width, doc.header.height).stroke();
    //
    doc.paths.rect(0, 0, doc.width, doc.height).stroke();
    //
    doc.footer.paths.rect(0, 0, doc.footer.width, doc.footer.height).stroke();
    //
    // write descriptions
    doc.header.drawText('Header');
    doc.drawText('Body');
    doc.footer.drawText('Footer');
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
