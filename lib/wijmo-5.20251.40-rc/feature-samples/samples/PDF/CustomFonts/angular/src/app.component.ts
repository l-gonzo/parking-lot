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
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'Document.pdf'),
    });
    //
    doc.registerFont({
      source: 'resources/fira/FiraSans-Regular.ttf',
      name: 'fira',
      style: 'normal',
      weight: 'normal',
      sansSerif: true,
    });
    //
    doc.registerFont({
      source: 'resources/fira/FiraSans-Bold.ttf',
      name: 'fira',
      style: 'normal',
      weight: 'bold',
      sansSerif: true,
    });
    //
    doc.drawText('Here is the standard Times font.');
    //
    let font = new pdf.PdfFont('fira');
    doc.drawText('Here is the FiraSans-Regular font.', null, null, { font: font });
    //
    font.weight = 'bold';
    doc.drawText('Here is the FiraSans-Bold font.', null, null, { font: font });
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
