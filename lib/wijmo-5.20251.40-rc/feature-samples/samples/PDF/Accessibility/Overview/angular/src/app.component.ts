import 'bootstrap.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as pdf from '@mescius/wijmo.pdf';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { IEmployee, getEmployees } from './app.data';
//
type TColumn = {
  header: string;
  binding: string;
  format: string;
};
//
enum TableSection {
  header,
  body,
  footer,
}
//
@Component({
  standalone: true,
  imports: [BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private readonly colWidth = 80;
  private readonly rowHeight = 18;
  private thinPen = new pdf.PdfPen('#000000', 0.5);

  //
  export() {
    let doc = new pdf.PdfDocument({
      info: {
        title: 'Expense Report',
      },
      tagged: true,
      displayTitle: true,
      lang: 'en-US',
      version: pdf.PdfVersion.v1_5,
      // The header will be automatically marked as a pagination artifact.
      header: {
        declarative: {
          text: 'Expense Report\t&[Page]\\&[Pages]',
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
      ended: (sender: pdf.PdfDocument, args: pdf.PdfDocumentEndedEventArgs) => pdf.saveBlob(args.blob, 'Document.pdf'),
    });
    //
    getEmployees().forEach((employee, i, arr) => {
      this.drawEmployee(doc, employee);
      //
      if (i < arr.length - 1) {
        doc.addPage();
      }
    });
    //
    doc.end();
  }
  //
  private drawEmployee(doc: pdf.PdfDocument, employee: IEmployee) {
    let tot = employee.expenses.totals;
    let expenses = employee.expenses.items.sort((a, b) => a.date.getTime() - b.date.getTime());
    //
    let minDate = expenses[0].date,
      maxDate = expenses[expenses.length - 1].date,
      columns: TColumn[] = [
        { header: 'Date', binding: 'date', format: 'd' },
        { header: 'Description', binding: 'description', format: 'c' },
        { header: 'Hotel', binding: 'hotel', format: 'c' },
        { header: 'Transport', binding: 'transport', format: 'c' },
        { header: 'Meal', binding: 'meal', format: 'c' },
        { header: 'Fuel', binding: 'fuel', format: 'c' },
        { header: 'Misc', binding: 'misc', format: 'c' },
        { header: 'Total', binding: 'total', format: 'c' },
      ],
      bold = new pdf.PdfFont('times', 10, 'normal', 'bold');
    //
    // * draw captions *
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Purpose: ', null, null, { font: bold, continued: true });
        doc.drawText(employee.purpose);
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('From: ', 380, 0, { font: bold, continued: true });
        doc.drawText(wijmo.changeType(minDate, wijmo.DataType.String, 'd'));
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('To: ', 470, 0, { font: bold, continued: true });
        doc.drawText(wijmo.changeType(maxDate, wijmo.DataType.String, 'd'));
      }),
    );
    //
    doc.moveDown(2);
    //
    let y = doc.y;
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Name: ', 20, y, { font: bold, continued: true });
        doc.drawText(employee.name);
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Position: ', 190, y, { font: bold, continued: true });
        doc.drawText(employee.position);
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('SSN: ', 360, y, { font: bold, continued: true });
        doc.drawText(employee.ssn);
      }),
    );
    //
    y = doc.y;
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Department: ', 20, y, { font: bold, continued: true });
        doc.drawText(employee.department);
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Manager: ', 190, y, { font: bold, continued: true });
        doc.drawText(employee.manager);
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Employee ID: ', 360, y, { font: bold, continued: true });
        doc.drawText(employee.id);
      }),
    );
    //
    doc.moveDown(2);
    //
    // * draw table *
    doc.saveState();
    //
    y = 0;
    let scale = doc.width / (columns.length * this.colWidth),
      docY = doc.y;
    //
    if (scale > 1) {
      scale = 1;
    }
    //
    doc.scale(scale, scale, new wijmo.Point(0, docY));
    doc.translate(0, docY);
    //
    let thead = doc.tag(pdf.PdfTagType.THead),
      tbody = doc.tag(pdf.PdfTagType.TBody),
      tfoot = doc.tag(pdf.PdfTagType.TFoot),
      table = doc.tag(pdf.PdfTagType.Table);
    //
    doc.addTag(table);
    table.add(thead);
    table.add(tbody);
    table.add(tfoot);
    //
    // header
    thead.add(
      this.renderRow(doc, TableSection.header, y, columns, (column: TColumn) => column.header, null, bold, '#fad9cd'),
    );
    y = this.rowHeight;
    // body
    expenses.forEach((item) => {
      tbody.add(
        this.renderRow(
          doc,
          TableSection.body,
          y,
          columns,
          (column: TColumn) => item[column.binding],
          (column: TColumn) => column.format,
        ),
      );
      y += this.rowHeight;
    });
    //
    // footer
    let totRow = ['Total', '', tot.hotel, tot.transport, tot.meal, tot.fuel, tot.misc, tot.total];
    tfoot.add(this.renderRow(doc, TableSection.footer, y, totRow, null, () => 'c', bold, '#fad9cd'));
    y += this.rowHeight;
    //
    doc.y = docY + y * scale;
    //
    doc.restoreState();
    //
    doc.moveDown(2);
    //
    // * draw captions *
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Subtotal: ', 400, doc.y, { font: bold, continued: true });
        doc.drawText(wijmo.changeType(tot.total - employee.advance, wijmo.DataType.String, 'c'));
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Cash Advance: ', 400, doc.y, { font: bold, continued: true });
        doc.drawText(wijmo.changeType(employee.advance, wijmo.DataType.String, 'c'));
      }),
    );
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        doc.drawText('Total: ', 400, doc.y, { font: bold, continued: true });
        doc.drawText(wijmo.changeType(tot.total, wijmo.DataType.String, 'c'));
      }),
    );
    //
    doc.moveDown(2);
    this.checkLineAvailable(doc);
    //
    y = doc.y;
    this.textWithPlaceholder(doc, 0, y, 'Employee signature:', 150);
    this.textWithPlaceholder(doc, 300, y, 'Date:', 75);
    //
    doc.moveDown();
    this.checkLineAvailable(doc);
    //
    y = doc.y;
    this.textWithPlaceholder(doc, 0, y, 'Approved by:', 150);
    this.textWithPlaceholder(doc, 300, y, 'Date:', 75);
  }
  //
  private checkLineAvailable(doc: pdf.PdfDocument) {
    if (doc.height - doc.y < doc.lineHeight() + doc.lineGap) {
      doc.addPage();
    }
  }
  //
  private renderRow(
    doc: pdf.PdfDocument,
    section: TableSection,
    y: number,
    values: any[],
    valueGetter: Function,
    formatGetter: Function,
    font?: pdf.PdfFont,
    brush?: pdf.PdfBrush | string,
  ) {
    let trTag = doc.tag(pdf.PdfTagType.TR);
    //
    values.forEach((v: any, idx: number) => {
      let x = idx * this.colWidth;
      //
      doc.artifact(() => doc.paths.rect(x, y, this.colWidth, this.rowHeight).fill(brush || '#f4b19b'), {
        type: pdf.PdfArtifactType.Layout,
      });
      //
      let value = valueGetter != null ? valueGetter(v) : v || '';
      let format = formatGetter != null ? formatGetter(v) : '';
      //
      if (value !== 'Total') {
        value = wijmo.changeType(value, wijmo.DataType.String, format);
      }
      //
      trTag.add(
        doc.tag(
          section === TableSection.header ? pdf.PdfTagType.TH : pdf.PdfTagType.TD,
          doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText(value, x + 3, y + 5, {
              font: font,
              height: this.rowHeight,
              width: this.colWidth,
            });
          }),
        ),
      );
    });
    //
    return trTag;
  }
  //
  private textWithPlaceholder(doc: pdf.PdfDocument, x: number, y: number, text: string, placeholderWidth: number) {
    let sz: pdf.IPdfTextMeasurementInfo;
    //
    doc.addTag(
      doc.tag(pdf.PdfTagType.P, () => {
        sz = doc.drawText(text, x, y);
      }),
    );
    //
    doc.artifact(() => {
      doc.paths
        .moveTo(x + sz.size.width, doc.y)
        .lineTo(x + sz.size.width + placeholderWidth, doc.y)
        .stroke(this.thinPen);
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
