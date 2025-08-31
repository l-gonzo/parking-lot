import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
function App() {
    const [flex, setFlex] = useState(null);
    const initializeFlexSheet = useEvent((flex) => {
        flex.deferUpdate(() => {
            for (let row = 0; row < flex.rows.length; row++) {
                for (let col = 0; col < flex.columns.length; col++) {
                    flex.setCellData(row, col, row + col);
                }
            }
        });
        setFlex(flex);
    });
    const handleAddRowHeader = () => {
        flex.rowHeaders.columns.push(new wjcGrid.Column());
    };
    const handleRemoveRowHeader = () => {
        let colCnt = flex.rowHeaders.columns.length;
        if (colCnt > 0) {
            flex.rowHeaders.columns.removeAt(colCnt - 1);
        }
        setFlex(flex);
    };
    const handleAddColumnHeader = () => {
        flex.columnHeaders.rows.push(new wjcGrid.Row());
        setFlex(flex);
    };
    const handleRemoveColumnHeader = () => {
        let rowCnt = flex.columnHeaders.rows.length;
        if (rowCnt > 0) {
            flex.columnHeaders.rows.removeAt(rowCnt - 1);
        }
        setFlex(flex);
    };
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet initialized={initializeFlexSheet}>
        <wjGridSheet.Sheet name="unbound" rowCount={20} columnCount={10}/>
      </wjGridSheet.FlexSheet>
      <div className="row well well-lg">
        <div className="btn-group">
          <button type="button" className="btn btn-default" onClick={handleAddRowHeader}>Add Row Header</button>
          <button type="button" className="btn btn-default" onClick={handleRemoveRowHeader}>
            Remove Row Header
          </button>
          <button type="button" className="btn btn-default" onClick={handleAddColumnHeader}>
            Add Column Header</button>
          <button type="button" className="btn btn-default" onClick={handleRemoveColumnHeader}>
            Remove Column Header</button>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
