import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
function App() {
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            header: {
                declarative: {
                    text: '\tTitle\t&[Page]',
                    font: new pdf.PdfFont('helvetica', 10, 'normal', 'bold')
                }
            },
            footer: {
                declarative: {
                    text: '\t&[Page]\\&[Pages]',
                    brush: '#3173c0',
                    font: new pdf.PdfFont('helvetica', 10, 'normal', 'bold')
                }
            },
            ended: (sender, args) => pdf.saveBlob(args.blob, 'Document.pdf')
        });
        //
        doc.drawText('Lorem ipsum');
        //
        doc.addPage();
        doc.drawText('Lorem ipsum');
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
