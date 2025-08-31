import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
import { getData } from './data';
function App() {
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            header: {
                height: 0
            },
            footer: {
                height: 0
            },
            ended: (sender, args) => pdf.saveBlob(args.blob, 'Document.pdf')
        });
        //
        let colWidth = 100, rowHeight = 18, data = getData(50), dataKeyMap = ['id', 'product', 'country'], y = 0;
        //
        for (let i = 0; i < 50; i++) {
            for (let j = 0; j < dataKeyMap.length; j++) {
                let x = j * colWidth;
                //
                doc.paths
                    .rect(x, y, colWidth, rowHeight)
                    .stroke();
                //
                doc.drawText(data[i][dataKeyMap[j]] + '', x + 2, y + 2, {
                    height: rowHeight,
                    width: colWidth
                });
            }
            //
            y += rowHeight;
            //
            if (y >= doc.height) {
                y = 0;
                doc.addPage();
            }
        }
        //
        doc.end();
    };
    return (<div className="container-fluid">
      {/* Export button */}
      <button className="btn btn-default" onClick={exportPDF}>Export</button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
