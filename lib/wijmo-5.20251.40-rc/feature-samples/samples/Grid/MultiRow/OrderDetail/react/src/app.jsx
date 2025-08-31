import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import './app.css';
import { data, layoutDefinition } from './data';
function App() {
    const [orderDetail, setOrderDetail] = useState(null);
    const initialized = useEvent((orderDetail) => {
        setOrderDetail(orderDetail);
    });
    const onExportXlsxClick = () => {
        wjGridXlsx.FlexGridXlsxConverter.saveAsync(orderDetail, undefined, "OrderDetail.xlsx");
    };
    const onExportPdfClick = () => {
        let doc = new wjPdf.PdfDocument({
            header: {
                declarative: {
                    text: "\t&[Page]\\&[Pages]"
                }
            },
            footer: {
                declarative: {
                    text: "\t&[Page]\\&[Pages]"
                }
            },
            ended: function (sender, args) {
                wjPdf.saveBlob(args.blob, "OrderDetail.pdf");
            }
        }), settings = {
            styles: {
                cellStyle: {
                    backgroundColor: "#ffffff",
                    borderColor: "#c6c6c6"
                },
                altCellStyle: {
                    backgroundColor: "#C0FFC0"
                },
                headerCellStyle: {
                    backgroundColor: "#eaeaea"
                }
            }
        };
        wjGridPdf.FlexGridPdfConverter.draw(orderDetail, doc, undefined, undefined, settings);
        doc.end();
    };
    return (<div className="container-fluid">
      <wjGrid.MultiRow id="orderDetail" itemsSource={data} layoutDefinition={layoutDefinition} initialized={initialized}/>
      <div className="btn-group">
        <button className="btn btn-default" onClick={onExportXlsxClick}>
          Export to Excel
        </button>
        <button className="btn btn-default" onClick={onExportPdfClick}>
          Export to PDF
        </button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
