import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
function App() {
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            pageSettings: {
                layout: pdf.PdfPageOrientation.Portrait,
                size: pdf.PdfPageSize.Letter,
                margins: {
                    left: 72,
                    top: 72,
                    right: 72,
                    bottom: 72
                }
            },
            ended: (sender, args) => pdf.saveBlob(args.blob, 'Document.pdf')
        });
        //
        // stroke areas
        doc.header.paths
            .rect(0, 0, doc.header.width, doc.header.height)
            .stroke();
        //
        doc.paths
            .rect(0, 0, doc.width, doc.height)
            .stroke();
        //
        doc.footer.paths
            .rect(0, 0, doc.footer.width, doc.footer.height)
            .stroke();
        //
        // write descriptions
        doc.header.drawText('Header');
        doc.drawText('Body');
        doc.footer.drawText('Footer');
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
