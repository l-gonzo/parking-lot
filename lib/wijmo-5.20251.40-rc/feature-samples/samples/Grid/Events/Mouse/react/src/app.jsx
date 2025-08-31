import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as grid from '@mescius/wijmo.grid';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const view = new wijmo.CollectionView(data, {
    groupDescriptions: ['country'] // group data by country
});
function App() {
    const flexInitialized = useEvent((sender) => {
        sender.addEventListener(sender.hostElement, 'mousemove', (e) => {
            let ht = sender.hitTest(e), logText = `panel <b>${grid.CellType[ht.cellType]}</b> row <b>${ht.row}</b> col <b>${ht.col}</b>`;
            if (e.target.classList.contains('my-button')) {
                logText += ' (fake button!)';
            }
            else if (e.target.tagName == 'INPUT' && e.target.type == 'checkbox') {
                logText += ' (checkbox!)';
            }
            else if (ht.panel == sender.cells) {
                if (sender.rows[ht.row] instanceof grid.GroupRow) {
                    logText += ' (group row)';
                }
                else {
                    logText += ' (value: <b>' + sender.cells.getCellData(ht.row, ht.col, true) + '</b>)';
                }
            }
            const node = document.querySelector('#log');
            if (node) {
                node.innerHTML = logText;
            }
        });
    });
    const formatFlexGrid = useEvent((sender, e) => {
        // add 'button' to country cells
        if (e.panel == sender.cells) {
            if (sender.columns[e.col].binding == 'country' && !(sender.rows[e.row] instanceof grid.GroupRow)) {
                if (sender.editRange != null && sender.editRange.contains(e.row, e.col)) {
                    let spanEle = document.createElement('span');
                    spanEle.className = 'my-button';
                    spanEle.innerHTML = '&#x2b24;';
                    sender.activeEditor.style.width = '75%';
                    e.cell.insertBefore(spanEle, sender.activeEditor);
                }
                else {
                    let html = '<span class="my-button">&#x2b24;</span>' + e.cell.innerHTML;
                    e.cell.innerHTML = html;
                }
            }
        }
    });
    return (<main className="container-fluid">
      <div id="log">please move the mouse over the grid</div>
      <wjGrid.FlexGrid initialized={flexInitialized} formatItem={formatFlexGrid} itemsSource={view}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
