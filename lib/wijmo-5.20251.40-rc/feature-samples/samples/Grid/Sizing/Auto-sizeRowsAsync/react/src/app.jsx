import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const theGridRef = useRef(null);
    const initialized = useEvent((grid) => {
        theGridRef.current = grid;
        setTimeout(() => {
            autoSizeRowsAsync(grid);
        }, 50);
    });
    const onLoadedRows = useEvent((grid) => {
        autoSizeRowsAsync(grid);
    });
    const onCellEditEnded = useEvent((grid, e) => {
        if (grid.columns[e.col].wordWrap) {
            autoSizeRowsAsync(grid, e.row);
        }
    });
    const onScrollPositionChanged = useEvent((grid) => {
        var vr = grid.viewRange;
        for (var r = vr.topRow; r <= vr.bottomRow; r++) {
            if (grid.rows[r].height == null) {
                grid.autoSizeRows(r, r);
            }
        }
    });
    const onResizedColumn = useEvent((grid, e) => {
        if (grid.columns[e.col].wordWrap) {
            autoSizeRowsAsync(grid);
        }
    });
    const autoSizeRowsAsync = useEvent((grid, rowIndex) => {
        if (rowIndex != null) {
            grid.rows[rowIndex].height = null;
        }
        else {
            grid.rows.forEach((row) => row.height = null);
        }
        grid.onScrollPositionChanged();
    });
    const onAsSyncClick = () => {
        var start = Date.now();
        theGridRef.current.autoSizeRows();
        alert("AutoSized all rows in " + (Date.now() - start) + "ms");
    };
    return (<main className="container-fluid">
      <button onClick={onAsSyncClick} className="btn btn-default">AutoSizeRows (synchronously)</button>
      <FlexGrid itemsSource={data} loadedRows={onLoadedRows} cellEditEnded={onCellEditEnded} scrollPositionChanged={onScrollPositionChanged} resizedColumn={onResizedColumn} initialized={initialized}>
        <FlexGridColumn binding="id" header="ID" minWidth={60} isReadOnly={true}/>
        <FlexGridColumn binding="countries" header="Countries" width={150} wordWrap={true}/>
        <FlexGridColumn binding="sales" header="Sales"/>
        <FlexGridColumn binding="expenses" header="Expenses"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
