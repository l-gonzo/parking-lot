import 'bootstrap.css';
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
      header: {
        declarative: {
          text: '\tTitle\t&[Page]',
          font: new pdf.PdfFont('helvetica', 10, 'normal', 'bold'),
        },
      },
      footer: {
        declarative: {
          text: '\t&[Page]\\&[Pages]',
          brush: '#3173c0',
          font: new pdf.PdfFont('helvetica', 10, 'normal', 'bold'),
        },
      },
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'Document.pdf'),
    });
    //
    doc.drawText('Lorem ipsum');
    //
    doc.addPage();
    doc.drawText('Lorem ipsum');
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
