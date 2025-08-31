import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
function App() {
    const initializeFlexSheet = useEvent((flex) => {
        flex.deferUpdate(() => {
            for (let row = 0; row < flex.rows.length; row++) {
                for (let col = 0; col < flex.columns.length; col++) {
                    flex.setCellData(row, col, row + col);
                }
            }
        });
    });
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet initialized={initializeFlexSheet}>
        <wjGridSheet.Sheet name="unbound" rowCount={20} columnCount={10}/>
      </wjGridSheet.FlexSheet>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
