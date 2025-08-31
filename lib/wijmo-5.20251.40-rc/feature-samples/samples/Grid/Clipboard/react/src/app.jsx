import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    // default clipboard behavior
    const onCopying = (grid, event) => {
        var selRng = grid.selection, readOnlyCells = [];
        // check if cells in the selected range are read only
        for (var row = selRng.topRow; row <= selRng.bottomRow; row++) {
            for (var col = selRng.leftCol; col <= selRng.rightCol; col++) {
                var cell = grid.cells.getCellElement(row, col);
                if (cell && grid.columns[col].isReadOnly)
                    readOnlyCells.push({ row: row, col: col });
            }
        }
        // show popup if a cell read-only is selected
        if (readOnlyCells.length > 0) {
            var popup = document.getElementById('thePopup');
            popup.classList.add('add-popup');
            setTimeout(function () {
                popup.classList.remove('add-popup');
            }, 3000);
        }
    };
    return (<main className="container-fluid">
      <h2>Default Grid</h2>
      <p>Copy and paste cell ranges like in Excel.</p>
      <div id="thePopup" className="popup">
            Some cells you are pasting are readonly and will not be updated.
            All other cells will be updated with pasted content.
        </div>
      <FlexGrid alternatingRowStep={0} itemsSource={data} copying={onCopying}>
        <FlexGridColumn binding="id" header="ID" width={80} isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country"/>
        <FlexGridColumn binding="active" header="Active"/>
        <FlexGridColumn binding="downloads" header="Downloads"/>
        <FlexGridColumn binding="sales" header="Sales"/>
        <FlexGridColumn binding="expenses" header="Expenses"/>
      </FlexGrid>
      <h2>Read-Only Grid</h2>
      <p>Copy data and column header information (pasting not allowed).</p>
      <FlexGrid copyHeaders={'Column'} isReadOnly={true} alternatingRowStep={0} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
