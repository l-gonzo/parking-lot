import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
function App() {
    const [mergedCell, setMergedCell] = useState({});
    const flexRef = useRef(null);
    const initializeFlexSheet = useEvent((flex) => {
        flexRef.current = flex;
        flex.addUnboundSheet('unbound', 20, 8);
        flexRef.current.deferUpdate(() => {
            for (let row = 0; row < flexRef.current.rows.length; row++) {
                for (let col = 0; col < flexRef.current.columns.length; col++) {
                    flexRef.current.setCellData(row, col, row + col);
                }
            }
        });
        flexRef.current.selectionChanged.addHandler(() => {
            setMergedCell(flexRef.current.getSelectionFormatState());
        });
    });
    const handleMergeCellsClick = () => {
        flexRef.current.mergeRange();
        setMergedCell(flexRef.current.getSelectionFormatState());
    };
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet id="sample-sheet" initialized={initializeFlexSheet}>
      </wjGridSheet.FlexSheet>
      <button onClick={handleMergeCellsClick} type="button" className="btn btn-default">
        {mergedCell.isMergedCell ? 'UnMerge' : 'Merge'}
      </button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
