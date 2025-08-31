import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import * as grid from '@mescius/wijmo.grid';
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
            image.setAttribute('aria-label', `${data['country']}`);
            e.cell.appendChild(image);
            //
            // add non-breaking space
            e.cell.appendChild(document.createTextNode('\u00A0'));
            //
            // add text
            e.cell.appendChild(document.createTextNode(`${data['country']}`));
        }
    });
    const exportPDF = () => {
        gridPdf.FlexGridPdfConverter.export(flexGridRef.current, 'FlexGrid.pdf', {
            maxPages: 10,
            documentOptions: {
                header: {
                    declarative: {
                        text: '\t&[Page]\\&[Pages]'
                    }
                },
                footer: {
                    declarative: {
                        text: '\t&[Page]\\&[Pages]'
                    }
                }
            },
            customCellContent: true,
            formatItem: (args) => {
                if (args.panel.cellType === grid.CellType.Cell) {
                    if (args.panel.columns[args.col].binding === 'country') {
                        let r = args.contentRect, sz = args.canvas.measureText(args.data, args.style.font, {
                            height: r.height,
                            width: r.width
                        }), image = args.canvas.openImage(`resources/${args.data}.png`), imageTop = r.top + (r.height - image.height) / 2, textTop = r.top + (r.height - sz.size.height) / 2;
                        //
                        // draw flag image
                        args.canvas.drawImage(image, r.left, imageTop);
                        //
                        // draw text
                        args.canvas.drawText(args.data, r.left + image.width + 3, textTop, {
                            brush: args.style.color,
                            font: args.style.font,
                            height: r.height,
                            width: r.width
                        });
                        //
                        // cancel standard cell content drawing
                        args.cancel = true;
                    }
                }
            }
        });
    };
    return (<main className="container-fluid">
      {/* Export button */}
      <button className="btn btn-default" onClick={exportPDF}>Export</button>

      {/* FlexGrid */}
      <wjcGrid.FlexGrid className="grid" autoGenerateColumns={false} headersVisibility="All" selectionMode="ListBox" itemsSource={data} formatItem={formatItem} initialized={initializeGrid}>
        <wjcGrid.FlexGridColumn header="ID" binding="id"/>
        <wjcGrid.FlexGridColumn header="Country" binding="country" isReadOnly={true}/>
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
