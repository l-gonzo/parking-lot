import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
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
        //
        let image = 'resources/wijmo1.png';
        //
        doc.drawText('This image is rendered in its original size:');
        doc.drawImage(image);
        doc.moveDown();
        //
        doc.drawText('This image is scaled to fit the width of 100:');
        doc.drawImage(image, undefined, undefined, { width: 100 });
        doc.moveDown();
        //
        doc.drawText('This image is scaled to fit the height of 25:');
        doc.drawImage(image, undefined, undefined, { height: 25 });
        doc.moveDown();
        //
        doc.drawText('This image is stretched to fit a rectangle of dimensions 100x25:');
        doc.paths.rect(doc.x, doc.y, 100, 25).stroke();
        doc.drawImage(image, undefined, undefined, {
            width: 100,
            height: 25
        });
        doc.moveDown();
        //
        doc.drawText('This image is centered and stretched proportionally to fit a rectangle of dimensions 100x25:');
        doc.paths.rect(doc.x, doc.y, 100, 25).stroke();
        doc.drawImage(image, undefined, undefined, {
            width: 100,
            height: 25,
            stretchProportionally: true,
            align: pdf.PdfImageHorizontalAlign.Center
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
