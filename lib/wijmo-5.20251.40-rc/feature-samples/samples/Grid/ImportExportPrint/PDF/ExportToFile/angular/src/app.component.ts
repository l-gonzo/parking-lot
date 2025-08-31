import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import '@angular/compiler';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as grid from '@mescius/wijmo.grid';
import * as pdf from '@mescius/wijmo.pdf';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
//
import { AfterViewInit, Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { DataService } from './app.data';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  // Reference enumerations to use them in markup.
  ScaleModeEnum = gridPdf.ScaleMode;
  PdfPageOrientationEnum = pdf.PdfPageOrientation;
  ExportModeEnum = gridPdf.ExportMode;
  //
  scaleMode = gridPdf.ScaleMode.ActualSize;
  orientation = pdf.PdfPageOrientation.Portrait;
  exportMode = gridPdf.ExportMode.All;
  //
  data: any[];
  @ViewChild('flexGrid', { static: true }) flexGrid: grid.FlexGrid;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData(25);
  }
  //
  export() {
    gridPdf.FlexGridPdfConverter.export(this.flexGrid, 'FlexGrid.pdf', {
      maxPages: 10,
      exportMode: this.exportMode,
      scaleMode: this.scaleMode,
      documentOptions: {
        pageSettings: {
          layout: this.orientation,
        },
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
    });
  }
  //
  ngAfterViewInit() {
    if (this.flexGrid) {
      this._applyGroupBy(this.flexGrid);
    }
  }
  //
  private _applyGroupBy(flexGrid: grid.FlexGrid) {
    let groupNames = ['Product', 'Country', 'Amount'];
    //
    // get the collection view, start update
    let cv = flexGrid.collectionView;
    cv.beginUpdate();
    //
    // clear existing groups
    cv.groupDescriptions.clear();
    //
    // add new groups
    for (let i = 0; i < groupNames.length; i++) {
      let propName = groupNames[i].toLowerCase();
      //
      if (propName == 'amount') {
        // group amounts in ranges
        // (could use the mapping function to group countries into continents,
        // names into initials, etc)
        let groupDesc = new wijmo.PropertyGroupDescription(propName, (item: any, prop: string) => {
          let value = item[prop];
          if (value > 1000) return 'Large Amounts';
          if (value > 100) return 'Medium Amounts';
          if (value > 0) return 'Small Amounts';
          return 'Negative';
        });
        //
        cv.groupDescriptions.push(groupDesc);
      } else {
        if (propName) {
          // group other properties by their specific values
          let groupDesc = new wijmo.PropertyGroupDescription(propName);
          cv.groupDescriptions.push(groupDesc);
        }
      }
    }
    //
    // done updating
    cv.endUpdate();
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
