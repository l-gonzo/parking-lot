import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
import * as wijmo from '@mescius/wijmo';
function App() {
    const exportPDF = () => {
        let doc = new pdf.PdfDocument({
            header: {
                height: 0 // no header
            },
            footer: {
                height: 0 // no footer
            },
            ended: (sender, args) => pdf.saveBlob(args.blob, 'Document.pdf')
        });
        let c1 = new wijmo.Color('#3173c0');
        let c2 = new wijmo.Color('#e69500');
        //
        // Use a bigger font to show fills and strokes clearly.
        doc.setFont(new pdf.PdfFont('times', 20));
        //
        doc.drawText('Lorem ', undefined, undefined, {
            continued: true
        });
        //
        doc.drawText('ipsum ', undefined, undefined, {
            continued: true,
            stroke: true
        });
        //
        doc.drawText('dolor ', undefined, undefined, {
            continued: true,
            brush: new pdf.PdfSolidBrush(c1),
            fill: true,
            // Override the stroke property. The text settings are retained between drawText calls if the continued property is used.
            stroke: false
        });
        //
        doc.drawText('sit ', undefined, undefined, {
            continued: true,
            pen: new pdf.PdfPen(c2),
            fill: false,
            stroke: true
        });
        //
        doc.drawText('amet.', undefined, undefined, {
            // A shorthand equivalent of new wijmo.pdf.PdfSolidBrush(c1)
            brush: c1,
            // A shorthand equivalent of new wijmo.pdf.PdfPen(c2)
            pen: c2,
            fill: true,
            stroke: true
        });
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
