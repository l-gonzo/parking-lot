import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import '@mescius/wijmo.chart.render';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjChartModule from '@mescius/wijmo.react.chart';
import * as pdf from '@mescius/wijmo.pdf';
import './app.css';
import { getEmployee } from './data';
function App() {
    const [employee, setEmployee] = useState(getEmployee());
    const [totals, setTotals] = useState([
        { name: 'Hotel', value: employee.expenses.totals.hotel },
        { name: 'Transport', value: employee.expenses.totals.transport },
        { name: 'Meal', value: employee.expenses.totals.meal },
        { name: 'Fuel', value: employee.expenses.totals.fuel },
        { name: 'Misc', value: employee.expenses.totals.misc }
    ]);
    const flexGridRef = useRef(null);
    const flexPieRef = useRef(null);
    const employeeRef = useRef(null);
    const initializeGrid = useEvent((ctl) => {
        flexGridRef.current = ctl;
    });
    const initializePie = useEvent((ctl) => {
        flexPieRef.current = ctl;
    });
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            header: {
                declarative: {
                    text: 'Expense Analysis Report',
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
            ended: (sender, args) => pdf.saveBlob(args.blob, 'FlexGrid.pdf')
        });
        //
        drawEmployee(doc, flexGridRef.current, flexPieRef.current, employee, () => doc.end());
    };
    const drawEmployee = (doc, flexGrid, flexPie, employee, done) => {
        let expenses = employee.expenses.items.sort((a, b) => a.date.getTime() - b.date.getTime()), minDate = expenses[0].date, maxDate = expenses[expenses.length - 1].date, bold = new pdf.PdfFont('times', 10, 'normal', 'bold');
        //
        doc.moveDown(2);
        //
        doc.drawText('Name: ', undefined, undefined, { font: bold, continued: true });
        doc.drawText(employee.name);
        //
        doc.drawText('From: ', undefined, undefined, { font: bold, continued: true });
        doc.drawText(wjcCore.changeType(minDate, wjcCore.DataType.String, 'd'));
        //
        doc.drawText('To: ', undefined, undefined, { font: bold, continued: true });
        doc.drawText(wjcCore.changeType(maxDate, wjcCore.DataType.String, 'd'));
        //
        doc.moveDown(2);
        let y = doc.y;
        //
        doc.drawText('Expense details:', 0, y);
        doc.drawText('Total expenses by category:', doc.width * 0.5 + 20, y);
        y = doc.y;
        //
        gridPdf.FlexGridPdfConverter.draw(flexGrid, doc, doc.width * 0.5, undefined, {
            styles: {
                cellStyle: {
                    backgroundColor: '#ffffff',
                    borderColor: '#c6c6c6'
                },
                altCellStyle: {
                    backgroundColor: '#f9f9f9'
                },
                groupCellStyle: {
                    font: { weight: 'bold' },
                    backgroundColor: '#dddddd'
                },
                headerCellStyle: {
                    backgroundColor: '#eaeaea'
                }
            }
        });
        //
        flexPie.saveImageToDataUrl(wjChart.ImageFormat.Png, (url) => {
            doc.drawImage(url, doc.width * 0.5 + 20, y, { width: doc.width * 0.5 - 20 });
            done();
        });
    };
    return (<main className="container-fluid">
      {/* Export button */}
      <button className="btn btn-default" onClick={exportPDF}>Export</button>

      {/* FlexGrid */}
      <wjcGrid.FlexGrid className="grid" autoGenerateColumns={false} headersVisibility="Column" allowMerging="All" itemsSource={employee.expenses.items} initialized={initializeGrid}>
        <wjcGrid.FlexGridColumn header="Date" binding="date" format="d" minWidth={80}/>
        <wjcGrid.FlexGridColumn header="Hotel" binding="hotel" format="c"/>
        <wjcGrid.FlexGridColumn header="Transport" binding="transport" format="c" minWidth={80}/>
        <wjcGrid.FlexGridColumn header="Meal" binding="meal" format="c"/>
        <wjcGrid.FlexGridColumn header="Fuel" binding="fuel" format="c"/>
        <wjcGrid.FlexGridColumn header="Misc" binding="misc" format="c"/>
      </wjcGrid.FlexGrid>

      <div className="col-xs-6">
        <wjChartModule.FlexPie binding="value" bindingName="name" innerRadius={0.75} initialized={initializePie} itemsSource={totals}>
          <wjChartModule.FlexChartDataLabel content='{value:c1}'/>
        </wjChartModule.FlexPie>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
