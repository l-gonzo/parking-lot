import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as chart from '@mescius/wijmo.chart';
import * as pdf from '@mescius/wijmo.pdf';
import '@mescius/wijmo.chart.render';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { IExpense, DataService } from './app.data';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  @ViewChild('flexPie', { static: true }) flexPie: chart.FlexPie;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = ((totals: IExpense) => [
      { name: 'Hotel', value: totals.hotel },
      { name: 'Transport', value: totals.transport },
      { name: 'Meal', value: totals.meal },
      { name: 'Fuel', value: totals.fuel },
      { name: 'Misc', value: totals.misc },
    ])(dataService.getExpenses().totals);
  }
  //
  export() {
    let doc = new pdf.PdfDocument({
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'Document.pdf'),
    });
    //
    this.flexPie.saveImageToDataUrl(chart.ImageFormat.Png, (url: string) => {
      doc.drawText('Total expenses by category:');
      doc.drawImage(url);
      doc.end();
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
