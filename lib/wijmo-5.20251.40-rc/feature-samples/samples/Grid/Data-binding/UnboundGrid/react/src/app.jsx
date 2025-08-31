import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useCallback, useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcGrid from "@mescius/wijmo.grid";
import './app.css';
function App() {
    const flexRef = useRef(null);
    const flexInitialized = useEvent((flex) => {
        flexRef.current = flex;
        update();
    });
    const update = useCallback(() => {
        const flex = flexRef.current;
        if (flex) {
            flex.allowResizing = wjcGrid.AllowResizing.Both;
            flex.allowDragging = wjcGrid.AllowDragging.Both;
            let r, c, i;
            // add 50 rows, 10 columns
            for (r = 0; r < 50; r++) {
                flex.rows.push(new wjcGrid.Row());
            }
            for (c = 0; c < 10; c++) {
                flex.columns.push(new wjcGrid.Column());
            }
            // populate the scrollable area
            for (r = 0; r < flex.rows.length; r++) {
                for (c = 0; c < flex.columns.length; c++) {
                    flex.setCellData(r, c, "r" + r + ",c" + c);
                }
            }
            // add 3 rows to the column header and 3 columns to the row header panels
            for (i = 0; i < 3; i++) {
                flex.columnHeaders.rows.insert(0, new wjcGrid.Row());
                flex.rowHeaders.columns.insert(0, new wjcGrid.Column());
            }
            // populate the fixed area
            let p = flex.columnHeaders;
            for (r = 0; r < p.rows.length; r++) {
                for (c = 0; c < p.columns.length; c++) {
                    p.setCellData(r, c, "cHdr r" + r + ",c" + c);
                }
            }
            p = flex.rowHeaders;
            for (r = 0; r < p.rows.length; r++) {
                for (c = 0; c < p.columns.length; c++) {
                    p.setCellData(r, c, "rHdr r" + r + ",c" + c);
                }
            }
            p = flex.topLeftCells;
            for (r = 0; r < p.rows.length; r++) {
                for (c = 0; c < p.columns.length; c++) {
                    p.setCellData(r, c, "tl r" + r + ",c" + c);
                }
            }
        }
    }, []);
    return (<main className="container-fluid">
      <wjGrid.FlexGrid initialized={flexInitialized}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
