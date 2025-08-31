import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import './app.css';
import { data } from './data';
function App() {
    const flexGridRef = useRef(null);
    const initializeGrid = useEvent((ctl) => {
        flexGridRef.current = ctl;
    });
    const formatItem = useEvent((sender, e) => {
        if (e.panel === sender.cells && sender.columns[e.col].binding === 'country') {
            let data = (e.panel.rows[e.row]).dataItem;
            //
            e.cell.textContent = '';
            //
            // add flag image
            let image = document.createElement('img');
            image.src = `resources/${data['country']}.png`;
            e.cell.appendChild(image);
            //
            // add non-breaking space
            e.cell.appendChild(document.createTextNode('\u00A0'));
            //
            // add text
            e.cell.appendChild(document.createTextNode(`${data['country']}-${data['capital']}`));
        }
    });
    const export1 = () => {
        gridPdf.FlexGridPdfConverter.export(flexGridRef.current, 'FlexGrid.pdf', {
            customCellContent: false
        });
    };
    const export2 = () => {
        gridPdf.FlexGridPdfConverter.export(flexGridRef.current, 'FlexGrid.pdf', {
            customCellContent: true
        });
    };
    const export3 = () => {
        gridPdf.FlexGridPdfConverter.export(flexGridRef.current, 'FlexGrid.pdf', {
            customCellContent: false,
            formatItem: formatCountryCell
        });
    };
    const formatCountryCell = (args) => {
        // if this is a regular grid cell...
        if (args.panel.cellType === wjGrid.CellType.Cell) {
            // ... that belongs to the 'country' column
            if (args.panel.columns[args.col].binding === 'country') {
                let 
                // get cell with custom content produced by a cell template or grid.formatItem handler
                cell = args.getFormattedCell(), 
                // bound rectangle of cell's content area
                contentRect = args.contentRect, 
                // construct flag image url based on country name passed in args.data
                image = args.canvas.openImage(`resources/${args.data}.png`), imageTop = contentRect.top + (contentRect.height - image.height) / 2;
                // draw flag image
                args.canvas.drawImage(image, contentRect.left, imageTop);
                // Draw custom cell text retrieved using the cell.textContent property,
                // right to the image and in the args.textTop vertical position. The latter
                // works because we draw text using default cell font.
                args.canvas.drawText(cell.textContent.trim(), contentRect.left + image.width + 3, args.textTop);
                // cancel standard cell content drawing
                args.cancel = true;
            }
        }
    };
    return (<main className="container-fluid">
      {/* Export button */}
      <button className="btn btn-default" onClick={export1}>Export (customCellContent = false)</button>
      <button className="btn btn-default" onClick={export2}>Export (customCellContent = true)</button>
      <button className="btn btn-default" onClick={export3}>Export (customCellContent = false + formatItem
        callback)</button>

      {/* FlexGrid */}
      <wjcGrid.FlexGrid className="grid" autoGenerateColumns={false} headersVisibility="All" selectionMode="ListBox" itemsSource={data} formatItem={formatItem} initialized={initializeGrid}>
        <wjcGrid.FlexGridColumn header="ID" binding="id"/>
        <wjcGrid.FlexGridColumn header="Country" binding="country" width="*" isReadOnly={true}/>
        <wjcGrid.FlexGridColumn header="Product" binding="product"/>
        <wjcGrid.FlexGridColumn header="Color" binding="color"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
