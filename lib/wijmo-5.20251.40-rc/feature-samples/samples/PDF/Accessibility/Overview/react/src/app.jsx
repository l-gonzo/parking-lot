import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import * as pdf from '@mescius/wijmo.pdf';
import * as wijmo from '@mescius/wijmo';
import { getEmployees } from './data';
var TableSection;
(function (TableSection) {
    TableSection[TableSection["header"] = 0] = "header";
    TableSection[TableSection["body"] = 1] = "body";
    TableSection[TableSection["footer"] = 2] = "footer";
})(TableSection || (TableSection = {}));
function App() {
    const colWidthRef = useRef(80);
    const rowHeightRef = useRef(18);
    const thinPenRef = useRef(new pdf.PdfPen('#000000', 0.5));
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            info: {
                title: 'Expense Report'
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
                    brush: '#bfc1c2'
                }
            },
            lineGap: 2,
            pageSettings: {
                margins: {
                    left: 36,
                    right: 36,
                    top: 36,
                    bottom: 36
                }
            },
            ended: (sender, args) => pdf.saveBlob(args.blob, 'Document.pdf')
        });
        //
        getEmployees().forEach((employee, i, arr) => {
            $_drawEmployee(doc, employee);
            //
            if (i < arr.length - 1) {
                doc.addPage();
            }
        });
        //
        doc.end();
    };
    const $_drawEmployee = (doc, employee) => {
        let tot = employee.expenses.totals;
        let expenses = employee.expenses.items.sort((a, b) => a.date.getTime() - b.date.getTime());
        //
        let minDate = expenses[0].date, maxDate = expenses[expenses.length - 1].date, columns = [
            { header: 'Date', binding: 'date', format: 'd' },
            { header: 'Description', binding: 'description', format: 'c' },
            { header: 'Hotel', binding: 'hotel', format: 'c' },
            { header: 'Transport', binding: 'transport', format: 'c' },
            { header: 'Meal', binding: 'meal', format: 'c' },
            { header: 'Fuel', binding: 'fuel', format: 'c' },
            { header: 'Misc', binding: 'misc', format: 'c' },
            { header: 'Total', binding: 'total', format: 'c' }
        ], bold = new pdf.PdfFont('times', 10, 'normal', 'bold');
        //
        // * draw captions *
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Purpose: ', undefined, undefined, { font: bold, continued: true });
            doc.drawText(employee.purpose);
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('From: ', 380, 0, { font: bold, continued: true });
            doc.drawText(wijmo.changeType(minDate, wijmo.DataType.String, 'd'));
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('To: ', 470, 0, { font: bold, continued: true });
            doc.drawText(wijmo.changeType(maxDate, wijmo.DataType.String, 'd'));
        }));
        //
        doc.moveDown(2);
        //
        let y = doc.y;
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Name: ', 20, y, { font: bold, continued: true });
            doc.drawText(employee.name);
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Position: ', 190, y, { font: bold, continued: true });
            doc.drawText(employee.position);
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('SSN: ', 360, y, { font: bold, continued: true });
            doc.drawText(employee.ssn);
        }));
        //
        y = doc.y;
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Department: ', 20, y, { font: bold, continued: true });
            doc.drawText(employee.department);
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Manager: ', 190, y, { font: bold, continued: true });
            doc.drawText(employee.manager);
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Employee ID: ', 360, y, { font: bold, continued: true });
            doc.drawText(employee.id);
        }));
        //
        doc.moveDown(2);
        //
        // * draw table *
        doc.saveState();
        //
        y = 0;
        let scale = doc.width / (columns.length * colWidthRef.current), docY = doc.y;
        //
        if (scale > 1) {
            scale = 1;
        }
        //
        doc.scale(scale, scale, new wijmo.Point(0, docY));
        doc.translate(0, docY);
        //
        let thead = doc.tag(pdf.PdfTagType.THead), tbody = doc.tag(pdf.PdfTagType.TBody), tfoot = doc.tag(pdf.PdfTagType.TFoot), table = doc.tag(pdf.PdfTagType.Table);
        //
        doc.addTag(table);
        table.add(thead);
        table.add(tbody);
        table.add(tfoot);
        //
        // header
        thead.add($_renderRow(doc, TableSection.header, y, columns, (column) => column.header, null, bold, '#fad9cd'));
        y = rowHeightRef.current;
        //
        // body
        expenses.forEach((item) => {
            tbody.add($_renderRow(doc, TableSection.body, y, columns, (column) => item[column.binding], (column) => column.format));
            y += rowHeightRef.current;
        });
        //
        // footer
        let totRow = ['Total', '', tot.hotel, tot.transport, tot.meal, tot.fuel, tot.misc, tot.total];
        tfoot.add($_renderRow(doc, TableSection.footer, y, totRow, null, () => 'c', bold, '#fad9cd'));
        //
        y += rowHeightRef.current;
        //
        doc.y = docY + y * scale;
        //
        doc.restoreState();
        //
        doc.moveDown(2);
        //
        // * draw captions *
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Subtotal: ', 400, doc.y, { font: bold, continued: true });
            doc.drawText(wijmo.changeType(tot.total - employee.advance, wijmo.DataType.String, 'c'));
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Cash Advance: ', 400, doc.y, { font: bold, continued: true });
            doc.drawText(wijmo.changeType(employee.advance, wijmo.DataType.String, 'c'));
        }));
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            doc.drawText('Total: ', 400, doc.y, { font: bold, continued: true });
            doc.drawText(wijmo.changeType(tot.total, wijmo.DataType.String, 'c'));
        }));
        //
        doc.moveDown(2);
        //
        $_checkLineAvailable(doc);
        //
        y = doc.y;
        $_textWithPlaceholder(doc, 0, y, 'Employee signature:', 150);
        $_textWithPlaceholder(doc, 300, y, 'Date:', 75);
        //
        doc.moveDown();
        //
        $_checkLineAvailable(doc);
        //
        y = doc.y;
        $_textWithPlaceholder(doc, 0, y, 'Approved by:', 150);
        $_textWithPlaceholder(doc, 300, y, 'Date:', 75);
    };
    const $_checkLineAvailable = (doc) => {
        if (doc.height - doc.y < doc.lineHeight() + doc.lineGap) {
            doc.addPage();
        }
    };
    const $_renderRow = (doc, section, y, values, valueGetter, formatGetter, font, brush) => {
        let trTag = doc.tag(pdf.PdfTagType.TR);
        values.forEach((v, idx) => {
            let x = idx * colWidthRef.current;
            doc.artifact(() => doc.paths.rect(x, y, colWidthRef.current, rowHeightRef.current).fill(brush || '#f4b19b'), { type: pdf.PdfArtifactType.Layout });
            let value = valueGetter != null ? valueGetter(v) : v || '';
            let format = formatGetter != null ? formatGetter(v) : '';
            //
            if (value !== 'Total') {
                value = wijmo.changeType(value, wijmo.DataType.String, format);
            }
            //
            trTag.add(doc.tag(section === TableSection.header ? pdf.PdfTagType.TH : pdf.PdfTagType.TD, doc.tag(pdf.PdfTagType.P, () => {
                doc.drawText(value, x + 3, y + 5, {
                    font: font,
                    height: rowHeightRef.current,
                    width: colWidthRef.current,
                });
            })));
        });
        //
        return trTag;
    };
    const $_textWithPlaceholder = (doc, x, y, text, placeholderWidth) => {
        let sz;
        //
        doc.addTag(doc.tag(pdf.PdfTagType.P, () => {
            sz = doc.drawText(text, x, y);
        }));
        //
        doc.artifact(() => {
            doc.paths
                .moveTo(x + sz.size.width, doc.y)
                .lineTo(x + sz.size.width + placeholderWidth, doc.y)
                .stroke(thinPenRef.current);
        });
    };
    return (<div className="container-fluid">
      <button className="btn btn-default" onClick={exportPDF}>Export</button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
