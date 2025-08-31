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
        height: 0, // no header
      },
      footer: {
        height: 0, // no footer
      },
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'Document.pdf'),
    });
    //
    let image = 'resources/wijmo1.png';
    //
    doc.drawText('This image is rendered in its original size:');
    doc.drawImage(image);
    doc.moveDown();
    //
    doc.drawText('This image is scaled to fit the width of 100:');
    doc.drawImage(image, null, null, { width: 100 });
    doc.moveDown();
    //
    doc.drawText('This image is scaled to fit the height of 25:');
    doc.drawImage(image, null, null, { height: 25 });
    doc.moveDown();
    //
    doc.drawText('This image is stretched to fit a rectangle of dimensions 100x25:');
    doc.paths.rect(doc.x, doc.y, 100, 25).stroke();
    doc.drawImage(image, null, null, {
      width: 100,
      height: 25,
    });
    doc.moveDown();
    //
    doc.drawText('This image is centered and stretched proportionally to fit a rectangle of dimensions 100x25:');
    doc.paths.rect(doc.x, doc.y, 100, 25).stroke();
    doc.drawImage(image, null, null, {
      width: 100,
      height: 25,
      stretchProportionally: true,
      align: pdf.PdfImageHorizontalAlign.Center,
    });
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
