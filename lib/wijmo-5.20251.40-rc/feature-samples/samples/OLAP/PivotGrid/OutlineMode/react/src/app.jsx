import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as olap from '@mescius/wijmo.olap';
import * as wjcOlap from '@mescius/wijmo.react.olap';
import { CellRange } from '@mescius/wijmo.grid';
import { saveFile } from '@mescius/wijmo';
import './app.css';
import { getData } from './data';
const ng = new olap.PivotEngine({
    itemsSource: getData(1000),
    showRowTotals: 'Subtotals',
    showColumnTotals: 'None',
    totalsBeforeData: true,
    rowFields: ['Country', 'Product', 'Color'],
    valueFields: ['Sales', 'Expenses', 'Downloads']
});
function App() {
    const [state, setState] = useState({
        outlineMode: true,
        customStyle: true,
        totalsBeforeData: true,
        showRowFieldHeaders: true,
    });
    const grid = useRef(null);
    // handle checkboxes
    const handleInputChange = (e) => {
        const id = e.target.id;
        const checked = e.target.checked;
        if (id) {
            // update the state
            state[id] = checked;
            switch (id) {
                case 'totalsBeforeData': // update engine from state
                    ng.totalsBeforeData = checked;
                    break;
                case 'outlineMode': // changing outlineMode resets subtotal position, style
                    if (checked) {
                        ng.totalsBeforeData = checked;
                        state.totalsBeforeData = checked;
                    }
                    else {
                        state.customStyle = checked;
                    }
                    break;
            }
            setState(Object.assign({}, state));
        }
    };
    // export grid to CSV
    const exportToCsv = () => {
        let g = grid.current;
        if (g) {
            let rng = new CellRange(0, 0, g.rows.length - 1, g.columns.length - 1), csv = g.getClipString(rng, true, true, true);
            saveFile(csv, 'FlexGrid.csv');
        }
    };
    return (<div className="container-fluid">
      <label>
        outlineMode{' '}
        <input id="outlineMode" type="checkbox" checked={state.outlineMode} onChange={handleInputChange}/>
      </label><br />
      <label>
        custom style{' '}
        <input id="customStyle" type="checkbox" checked={state.customStyle} onChange={handleInputChange}/>
      </label><br />
      <label>
        totalsBeforeData{' '}
        <input id="totalsBeforeData" type="checkbox" checked={state.totalsBeforeData} onChange={handleInputChange}/>
      </label><br />
      <label>
        showRowFieldHeaders{' '}
        <input id="showRowFieldHeaders" type="checkbox" checked={state.showRowFieldHeaders} onChange={handleInputChange}/>
      </label><br />
      <div className="row">
        <div className="col-sm-5">
          <wjcOlap.PivotPanel itemsSource={ng}/>
        </div>
        <div className={'col-sm-7' + (state.customStyle ? ' outline' : '')}>
          <wjcOlap.PivotGrid initialized={(sender) => { grid.current = sender; }} // save reference to the grid
     itemsSource={ng} outlineMode={state.outlineMode} showRowFieldHeaders={state.showRowFieldHeaders}/>
          <button className="btn btn-primary" onClick={exportToCsv}>
            Export to CSV
          </button>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
