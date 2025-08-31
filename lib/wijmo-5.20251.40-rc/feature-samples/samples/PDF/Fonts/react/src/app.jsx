import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
function App() {
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            ended: (sender, args) => pdf.saveBlob(args.blob, 'FlexGrid.pdf')
        });
        doc.drawText('This text uses the default document font, Times 10.');
        doc.drawText('This text uses Times Bold Oblique 20.', undefined, undefined, { font: new pdf.PdfFont('times', 20, 'oblique', 'bold') });
        doc.setFont(new pdf.PdfFont('helvetica'));
        doc.drawText('This text uses Helvetica 10.');
        doc.drawText('This text also uses Helvetica 10.');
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
