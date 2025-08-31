import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
function App() {
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            ended: (sender, args) => pdf.saveBlob(args.blob, 'Document.pdf')
        });
        //
        doc.registerFont({
            source: 'resources/fira/FiraSans-Regular.ttf',
            name: 'fira',
            style: 'normal',
            weight: 'normal',
            sansSerif: true
        });
        //
        doc.registerFont({
            source: 'resources/fira/FiraSans-Bold.ttf',
            name: 'fira',
            style: 'normal',
            weight: 'bold',
            sansSerif: true
        });
        //
        doc.drawText('Here is the standard Times font.');
        //
        let font = new pdf.PdfFont('fira');
        doc.drawText('Here is the FiraSans-Regular font.', undefined, undefined, { font: font });
        //
        font.weight = 'bold';
        doc.drawText('Here is the FiraSans-Bold font.', undefined, undefined, { font: font });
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
