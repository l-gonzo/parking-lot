import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import * as pdf from '@mescius/wijmo.pdf';
import './app.css';
import { data } from './data';
function App() {
    const flexGridRef = useRef(null);
    const initializeGrid = useEvent((ctl) => {
        flexGridRef.current = ctl;
    });
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            header: {
                declarative: {
                    text: '\t&[Page]\\&[Pages]'
                }
            },
            footer: {
                declarative: {
                    text: '\t&[Page]\\&[Pages]'
                }
            },
            ended: (sender, args) => pdf.saveBlob(args.blob, 'FlexGrid.pdf')
        });
        //
        let settings = {
            styles: {
                cellStyle: {
                    backgroundColor: '#ffffff',
                    borderColor: '#c6c6c6'
                },
                altCellStyle: {
                    backgroundColor: '#f9f9f9'
                },
                groupCellStyle: {
                    backgroundColor: '#dddddd'
                },
                headerCellStyle: {
                    backgroundColor: '#eaeaea'
                }
            }
        };
        //
        doc.drawText('This grid is scaled to fit the width of 200 and drawn using the draw method.', undefined, undefined, { width: 200 });
        doc.moveDown();
        gridPdf.FlexGridPdfConverter.draw(flexGridRef.current, doc, 200, undefined, settings);
        //
        doc.drawText('This grid is drawn in its original size using the drawToPosition method.', 220, 0);
        doc.moveDown();
        gridPdf.FlexGridPdfConverter.drawToPosition(flexGridRef.current, doc, new wjcCore.Point(220, doc.y), undefined, undefined, settings);
        //
        doc.drawText('This grid is drawn in its original size using the draw method and is split into multiple pages.', 0, 400);
        doc.moveDown();
        gridPdf.FlexGridPdfConverter.draw(flexGridRef.current, doc, undefined, undefined, settings);
        //
        doc.end();
    };
    return (<main className="container-fluid">
      {/* Export button */}
      <button className="btn btn-default" onClick={exportPDF}>Export</button>

      {/* FlexGrid */}
      <wjcGrid.FlexGrid className="grid" autoGenerateColumns={false} headersVisibility="Column" selectionMode="ListBox" itemsSource={data} initialized={initializeGrid}>
        <wjcGrid.FlexGridColumn header="ID" binding="id"/>
        <wjcGrid.FlexGridColumn header="Start Date" binding="start" format="d"/>
        <wjcGrid.FlexGridColumn header="End Date" binding="end" format="d"/>
        <wjcGrid.FlexGridColumn header="Country" binding="country"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
