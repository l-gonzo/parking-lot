import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
import { workers } from './data';
function App() {
    const workersGridRef = useRef(null);
    const initialGrid = useEvent((grid) => {
        workersGridRef.current = grid;
        // add columns
        workersGridRef.current.columns.push(new wjGrid.Column({ header: 'Name' }));
        workersGridRef.current.columns.push(new wjGrid.Column({ header: 'Hours', dataType: 'Number', format: 'n2' }));
        workersGridRef.current.columns.push(new wjGrid.Column({ header: 'Rate', dataType: 'Number', format: 'n2' }));
        // add rows
        for (let w = 0; w < workers.length; w++) {
            // add worker
            let worker = workers[w];
            let row = new wjGrid.GroupRow();
            row.dataItem = worker;
            row.isReadOnly = false;
            row.level = 0;
            workersGridRef.current.rows.push(row);
            workersGridRef.current.setCellData(row.index, 0, worker.name);
            for (let c = 0; c < worker.checks.length; c++) {
                // add check
                let check = worker.checks[c];
                row = new wjGrid.GroupRow();
                row.dataItem = check;
                row.isReadOnly = false;
                row.level = 1;
                workersGridRef.current.rows.push(row);
                workersGridRef.current.setCellData(row.index, 0, check.name);
                for (let e = 0; e < check.earnings.length; e++) {
                    // add earning
                    let earning = check.earnings[e];
                    row = new wjGrid.GroupRow();
                    row.dataItem = earning;
                    row.isReadOnly = false;
                    row.level = 2;
                    workersGridRef.current.rows.push(row);
                    workersGridRef.current.setCellData(row.index, 0, earning.name);
                    workersGridRef.current.setCellData(row.index, 1, earning.hours);
                    workersGridRef.current.setCellData(row.index, 2, earning.rate);
                }
            }
        }
    });
    const onBeginningEdit = useEvent((flexGird, e) => {
        let value = e.panel.getCellData(e.row, e.col, true);
        if (value == null) {
            e.cancel = true; // can't edit!
        }
    });
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid headersVisibility="Column" selectionMode="Row" beginningEdit={onBeginningEdit} initialized={initialGrid}>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
