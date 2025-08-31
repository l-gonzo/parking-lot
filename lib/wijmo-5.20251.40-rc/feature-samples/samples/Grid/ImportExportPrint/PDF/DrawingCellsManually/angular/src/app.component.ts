import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as grid from '@mescius/wijmo.grid';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { DataService } from './app.data';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  @ViewChild('flexGrid', { static: true }) flexGrid: grid.FlexGrid;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData(5);
  }
  //
  export() {
    gridPdf.FlexGridPdfConverter.export(this.flexGrid, 'FlexGrid.pdf', {
      maxPages: 10,
      documentOptions: {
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
      },
      customCellContent: true,
      formatItem: (args: gridPdf.PdfFormatItemEventArgs) => {
        if (args.panel.cellType === grid.CellType.Cell) {
          if (args.panel.columns[args.col].binding === 'country') {
            let r = args.contentRect,
              sz = args.canvas.measureText(args.data, args.style.font, {
                height: r.height,
                width: r.width,
              }),
              image = args.canvas.openImage(`resources/${args.data}.png`),
              imageTop = r.top + (r.height - image.height) / 2,
              textTop = r.top + (r.height - sz.size.height) / 2;
            //
            // draw flag image
            args.canvas.drawImage(image, r.left, imageTop);
            //
            // draw text
            args.canvas.drawText(args.data, r.left + image.width + 3, textTop, {
              brush: args.style.color,
              font: args.style.font,
              height: r.height,
              width: r.width,
            });
            //
            // cancel standard cell content drawing
            args.cancel = true;
          }
        }
      },
    });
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
