import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
function App() {
    const [isFrozen, setIsFrozen] = useState(false);
    const flexRef = useRef(null);
    const initializeFlexSheet = useEvent((flex) => {
        flexRef.current = flex;
        flex.addUnboundSheet('unbound', 30, 12);
        flex.deferUpdate(() => {
            let colIdx, rowIdx;
            for (colIdx = 0; colIdx < flex.columns.length; colIdx++) {
                for (rowIdx = 0; rowIdx < flex.rows.length; rowIdx++) {
                    flex.setCellData(rowIdx, colIdx, colIdx + rowIdx);
                }
            }
        });
        flex.selectedSheetChanged.addHandler(() => {
            if (flex.frozenColumns > 0 || flex.frozenRows > 0) {
                setIsFrozen(true);
            }
            else {
                setIsFrozen(false);
            }
        });
    });
    const handleFreezeCellsClick = () => {
        if (flexRef.current) {
            flexRef.current.freezeAtCursor();
            if (flexRef.current.frozenColumns > 0 || flexRef.current.frozenRows > 0) {
                setIsFrozen(true);
            }
            else {
                setIsFrozen(false);
            }
        }
    };
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet initialized={initializeFlexSheet}>
      </wjGridSheet.FlexSheet>
      <button type="button" className="btn btn-default" onClick={handleFreezeCellsClick}>
        {isFrozen ? 'UnFreeze' : 'Freeze'}
      </button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
