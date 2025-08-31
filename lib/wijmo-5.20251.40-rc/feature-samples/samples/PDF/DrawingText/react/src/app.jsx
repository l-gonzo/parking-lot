import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as pdf from '@mescius/wijmo.pdf';
function App() {
    const exportPDF = () => {
        let lorem = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam in suscipit purus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Vivamus nec hendrerit felis. Morbi aliquam facilisis risus eu lacinia.';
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
        let bold = new pdf.PdfFont();
        bold.weight = 'bold';
        //
        doc.drawText('This text is aligned to left (default):', undefined, undefined, { font: bold });
        doc.drawText(lorem);
        doc.moveDown();
        //
        doc.drawText('This text is aligned to right:', undefined, undefined, { font: bold });
        doc.drawText(lorem, undefined, undefined, { align: pdf.PdfTextHorizontalAlign.Right });
        doc.moveDown();
        //
        doc.drawText('This text is centered:', undefined, undefined, { font: bold });
        doc.drawText(lorem, undefined, undefined, { align: pdf.PdfTextHorizontalAlign.Center });
        doc.moveDown();
        //
        doc.drawText('This text is justified:', undefined, undefined, { font: bold });
        doc.drawText(lorem, undefined, undefined, { align: pdf.PdfTextHorizontalAlign.Justify });
        doc.moveDown();
        //
        doc.drawText('This text is wrapped and clipped by a rectangle of dimensions 100x100:', undefined, undefined, { font: bold });
        doc.drawText(lorem, undefined, undefined, { width: 100, height: 100 });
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
