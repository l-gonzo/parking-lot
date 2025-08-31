import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import { glbz, isNumber, saveFile } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { CellRange } from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
;
function App() {
    const gridRef = useRef(null);
    // update aggregates for a range, accounting for overlapping ranges
    const aggregateRange = (tally, grid, ranges, index) => {
        let rng = ranges[index];
        for (let r = rng.topRow; r <= rng.bottomRow; r++) {
            for (let c = rng.leftCol; c <= rng.rightCol; c++) {
                // account for overlapping ranges
                let overlapped = false;
                for (let i = 0; i < index && !overlapped; i++) {
                    let rng = ranges[i];
                    if (rng.contains(r, c)) {
                        overlapped = true;
                    }
                }
                // tally non-overlapped cells
                if (!overlapped) {
                    let data = grid.getCellData(r, c, false);
                    if (isNumber(data)) { // handle numbers
                        tally.cnt++;
                        tally.sum += data;
                    }
                    if (data !== '' && data !== null) { // handle non-empty cells
                        tally.cntAll++;
                    }
                }
            }
        }
        tally.avg = tally.cnt > 0 ? tally.sum / tally.cnt : 0;
    };
    // export the grid or selection to CSV
    const exportGridToCsv = (grid, selection) => {
        let rng = selection
            ? null // selection plus extended selection
            : new CellRange(0, 0, grid.rows.length - 1, grid.columns.length - 1);
        let csv = grid.getClipString(rng, true, true);
        saveFile(csv, selection ? 'FlexGridSelection.csv' : 'FlexGrid.csv');
    };
    return (<main className="container-fluid">
      <FlexGrid alternatingRowStep={0} showMarquee={true} anchorCursor={true} selectionMode="MultiRange" showSelectedHeaders="All" itemsSource={data} initialized={(s) => gridRef.current = s} 
    // update aggregate display when selection changes
    selectionChanged={(s) => {
            // calculate aggregates
            let tally = { cnt: 0, cntAll: 0, sum: 0, avg: 0 }, ranges = gridRef.current.selectedRanges;
            for (let i = 0; i < ranges.length; i++) {
                aggregateRange(tally, gridRef.current, ranges, i);
            }
            // update the display using template literals
            let msg = (tally.cnt > 1)
                ? glbz `Count: <b>${tally.cntAll}:n0</b>\tAverage: <b>${tally.avg}:g4\tSum: <b>${tally.sum}:g4</b>`
                : (tally.cntAll > 1)
                    ? glbz `Count: <b>${tally.cntAll}:n0</b>`
                    : 'Ready';
            // update the display using wijmo.format
            //let msg = (tally.cnt > 1)
            //    ? format('Count: <b>{cntAll:n0}</b>\tAverage: <b>{avg:g4}</b>\tSum: <b>{sum:g4}</b>', tally)
            //    : (tally.cntAll > 1)
            //        ? format('Count: <b>{cntAll:n0}</b>', tally)
            //        : 'Ready';
            // show the result
            const node = document.getElementById('mr-aggregates');
            if (node) {
                node.innerHTML = msg;
            }
        }}/>
      <pre id="mr-aggregates">Ready</pre>
      <button className="btn btn-primary" onClick={() => exportGridToCsv(gridRef.current, false)}>
        Export Whole Grid
      </button>
      {' '}
      <button id="btn-csv-sel" className="btn btn-primary" onClick={() => exportGridToCsv(gridRef.current, true)}>
        Export Selection
      </button>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
