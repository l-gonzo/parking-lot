import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as olap from '@mescius/wijmo.olap';
import * as gridXlsx from '@mescius/wijmo.grid.xlsx';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import * as pdf from '@mescius/wijmo.pdf';
import * as Olap from '@mescius/wijmo.react.olap';
import { CellRange } from '@mescius/wijmo.grid';
import { saveFile } from '@mescius/wijmo';
import './app.css';
import { getData } from './data';
const ng = new olap.PivotEngine({
    itemsSource: getData(1000),
    valueFields: ['Amount'],
    rowFields: ['Buyer', 'Type'],
    showRowTotals: 'Subtotals',
    showColumnTotals: 'Subtotals'
});
ng.fields.getField('Amount').format = 'c0';
ng.fields.getField('Date').format = 'yyyy';
function App() {
    const pivotGridRef = useRef(null);
    const initializePivotGrid = useEvent((sender) => {
        pivotGridRef.current = sender;
    });
    const exportGrid = (docType) => {
        const grid = pivotGridRef.current;
        if (grid) {
            if (docType === 'csv') {
                let rng = new CellRange(0, 0, grid.rows.length - 1, grid.columns.length - 1), csv = grid.getClipString(rng, true, true, true); // save CSV with column and row headers
                saveFile(csv, 'PivotGrid.csv');
            }
            else if (docType === 'xlsx') {
                // create book with current view
                let book = gridXlsx.FlexGridXlsxConverter.saveAsync(grid, {
                    includeColumnHeaders: true,
                    includeRowHeaders: true
                });
                book.sheets[0].name = 'PivotGrid';
                // save the book
                book.saveAsync('PivotGrid.xlsx');
            }
            else if (docType === 'pdf') {
                gridPdf.FlexGridPdfConverter.export(grid, 'PivotGrid.pdf', {
                    maxPages: 10,
                    scaleMode: gridPdf.ScaleMode.PageWidth,
                    documentOptions: {
                        compress: true,
                        header: { declarative: { text: '\t&[Page] of &[Pages]' } },
                        footer: { declarative: { text: '\t&[Page] of &[Pages]' } },
                        info: { author: 'GrapeCity', title: 'PivotGrid' }
                    },
                    styles: {
                        cellStyle: { backgroundColor: '#ffffff', borderColor: '#c6c6c6' },
                        altCellStyle: { backgroundColor: '#f9f9f9' },
                        groupCellStyle: { backgroundColor: '#dddddd' },
                        headerCellStyle: { backgroundColor: '#eaeaea' }
                    }
                });
            }
            else if (docType === 'pdfdoc') {
                // create the document
                let doc = new pdf.PdfDocument({
                    compress: true,
                    header: { declarative: { text: '\t&[Page]\\&[Pages]' } },
                    ended: (sender, args) => {
                        pdf.saveBlob(args.blob, 'PivotGridDoc.pdf');
                    }
                });
                // add some content
                doc.drawText('This is a PivotGrid control:');
                // add the grid (400pt wide)
                gridPdf.FlexGridPdfConverter.draw(grid, doc, 400);
                // finish document
                doc.end();
            }
        }
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-5">
          <Olap.PivotPanel itemsSource={ng}/>
        </div>
        <div className="col-sm-7">
          <Olap.PivotGrid itemsSource={ng} initialized={initializePivotGrid}/>
        </div>
      </div>
      <p>
        Export grid to:&nbsp;
        <button id="csv" className="btn btn-primary" onClick={() => exportGrid('csv')}>
          CSV
        </button>
        &nbsp;
        <button id="xlsx" className="btn btn-primary" onClick={() => exportGrid('xlsx')}>
          XLSX
        </button>
        &nbsp;
        <button id="pdf" className="btn btn-primary" onClick={() => exportGrid('pdf')}>
          PDF
        </button>
        &nbsp;
        <button id="pdfdoc" className="btn btn-primary" onClick={() => exportGrid('pdfdoc')}>
          PDF Document
        </button>
      </p>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
