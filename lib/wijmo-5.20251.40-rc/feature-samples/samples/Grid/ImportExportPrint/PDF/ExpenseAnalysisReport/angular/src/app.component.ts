import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as chart from '@mescius/wijmo.chart';
import '@mescius/wijmo.chart.render';
import * as grid from '@mescius/wijmo.grid';
import * as pdf from '@mescius/wijmo.pdf';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { DataService, IEmployee, IExpense } from './app.data';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  employee: IEmployee;
  totals: any[];
  @ViewChild('flexGrid', { static: true }) flexGrid: grid.FlexGrid;
  @ViewChild('flexPie', { static: true }) flexPie: chart.FlexPie;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.employee = dataService.getEmployee();
    //
    this.totals = ((totals: IExpense) => [
      { name: 'Hotel', value: totals.hotel },
      { name: 'Transport', value: totals.transport },
      { name: 'Meal', value: totals.meal },
      { name: 'Fuel', value: totals.fuel },
      { name: 'Misc', value: totals.misc },
    ])(this.employee.expenses.totals);
  }
  //
  export() {
    let doc = new pdf.PdfDocument({
      header: {
        declarative: {
          text: 'Expense Analysis Report',
          font: new pdf.PdfFont('times', 12),
          brush: '#bfc1c2',
        },
      },
      lineGap: 2,
      pageSettings: {
        margins: {
          left: 36,
          right: 36,
          top: 36,
          bottom: 36,
        },
      },
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'FlexGrid.pdf'),
    });
    //
    this.drawEmployee(doc, this.flexGrid, this.flexPie, this.employee, () => doc.end());
  }
  //
  drawEmployee(
    doc: pdf.PdfDocument,
    flexGrid: grid.FlexGrid,
    flexPie: chart.FlexPie,
    employee: IEmployee,
    done: Function,
  ) {
    let expenses = employee.expenses.items.sort((a, b) => a.date.getTime() - b.date.getTime()),
      minDate = expenses[0].date,
      maxDate = expenses[expenses.length - 1].date,
      bold = new pdf.PdfFont('times', 10, 'normal', 'bold');
    //
    doc.moveDown(2);
    //
    doc.drawText('Name: ', undefined, undefined, { font: bold, continued: true });
    doc.drawText(employee.name);
    //
    doc.drawText('From: ', undefined, undefined, { font: bold, continued: true });
    doc.drawText(wijmo.changeType(minDate, wijmo.DataType.String, 'd'));
    //
    doc.drawText('To: ', undefined, undefined, { font: bold, continued: true });
    doc.drawText(wijmo.changeType(maxDate, wijmo.DataType.String, 'd'));
    //
    doc.moveDown(2);
    let y = doc.y;
    //
    doc.drawText('Expense details:', 0, y);
    doc.drawText('Total expenses by category:', doc.width * 0.5 + 20, y);
    y = doc.y;
    //
    gridPdf.FlexGridPdfConverter.draw(flexGrid, doc, doc.width * 0.5, null, {
      styles: {
        cellStyle: {
          backgroundColor: '#ffffff',
          borderColor: '#c6c6c6',
        },
        altCellStyle: {
          backgroundColor: '#f9f9f9',
        },
        groupCellStyle: {
          font: { weight: 'bold' },
          backgroundColor: '#dddddd',
        },
        headerCellStyle: {
          backgroundColor: '#eaeaea',
        },
      },
    });
    //
    flexPie.saveImageToDataUrl(chart.ImageFormat.Png, (url: string) => {
      doc.drawImage(url, doc.width * 0.5 + 20, y, { width: doc.width * 0.5 - 20 });
      done();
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
