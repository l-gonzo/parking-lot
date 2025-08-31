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
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'FlexGrid.pdf'),
    });
    //
    doc.drawText('This text uses the default document font, Times 10.');
    //
    doc.drawText('This text uses Times Bold Oblique 20.', null, null, {
      font: new pdf.PdfFont('times', 20, 'oblique', 'bold'),
    });
    //
    doc.setFont(new pdf.PdfFont('helvetica'));
    doc.drawText('This text uses Helvetica 10.');
    doc.drawText('This text also uses Helvetica 10.');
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
