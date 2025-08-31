import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    const flexRef = useRef(null);
    const initGrid = useEvent((grid) => {
        flexRef.current = grid;
        makeDragSource(flexRef.current);
        makeDropTarget(document.querySelector("#theTarget"));
    });
    const makeDragSource = (s) => {
        s.itemFormatter = (panel, r, c, cell) => {
            if (panel.cellType == wjcGrid.CellType.RowHeader) {
                cell.textContent = (r + 1).toString();
                cell.draggable = true;
            }
        };
        // disable built-in row drag/drop
        s.addEventListener(s.hostElement, "mousedown", (e) => {
            if (s.hitTest(e).cellType == wjcGrid.CellType.RowHeader) {
                e.stopPropagation();
            }
        }, true);
        // handle drag start
        s.addEventListener(s.hostElement, "dragstart", (e) => {
            let ht = s.hitTest(e);
            if (ht.cellType == wjcGrid.CellType.RowHeader) {
                s.select(new wjcGrid.CellRange(ht.row, 0, ht.row, s.columns.length - 1));
                e.dataTransfer.effectAllowed = "copy";
                e.dataTransfer.setData("text", ht.row.toString());
            }
        }, true);
    };
    const makeDropTarget = (s) => {
        s.addEventListener("dragover", (e) => {
            let dragRow = e.dataTransfer.getData("text");
            if (dragRow != null) {
                e.dataTransfer.dropEffect = "copy";
                e.preventDefault();
            }
        });
        s.addEventListener("drop", (e) => {
            let dragRow = e.dataTransfer.getData("text");
            if (dragRow != null) {
                let item = flexRef.current.rows[parseInt(dragRow)].dataItem;
                alert("thanks for dropping row " +
                    JSON.stringify(item) +
                    " here.");
                e.preventDefault();
            }
        });
    };
    return (<main className="container-fluid">
      <p>Drag rows from the grid by the row header:</p>
      <wjGrid.FlexGrid initialized={initGrid} itemsSource={data}/>
      <p>And drop them here:</p>
      <div id="theTarget" className="theTarget">Drop rows here...</div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
