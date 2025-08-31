import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcCore from '@mescius/wijmo';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ngFmt = new wjcOlap.PivotEngine({
    autoGenerateFields: false,
    itemsSource: getData(10000),
    showColumnTotals: 'GrandTotals',
    showRowTotals: 'None',
    fields: [
        { binding: 'product', header: 'Product' },
        { binding: 'date', header: 'Date', format: 'yyyy \"Q\"q' },
        { binding: 'sales', header: 'Sales', format: 'n0' },
        { binding: 'sales', header: 'Diff', format: 'p0', showAs: 'DiffRowPct' }
    ],
    rowFields: ['Date'],
    columnFields: ['Product'],
    valueFields: ['Sales', 'Diff']
});
function App() {
    const [customDetails, setCustomDetails] = useState(true);
    const pivotGridRef = useRef(null);
    const customDetailsRef = useRef(null);
    const initializePivotGrid = useEvent((pivotGrid) => {
        pivotGridRef.current = pivotGrid;
        const detailGridHost = pivotGrid.detailDialog.hostElement.querySelector('.wj-flexgrid');
        const detailGrid = wjcCore.Control.getControl(detailGridHost);
        pivotGrid.detailDialog.showing.addHandler((s) => {
            if (customDetailsRef.current.checked) {
                //
                // customize summary info above the grid
                // the default format is this:
                // Row: <b>{rowHeader}</b></br>
                // Column: <b>{columnHeader}</b><br>
                // {cellHeader}: <b>{cellValue}</b>
                const summary = s.hostElement.querySelector('.wj-summary'), fmt = 'Details for <b>{columnHeader}</b> on ' +
                    '<b>{rowHeader}</b>: <b>{cellHeader}</b> is ' +
                    '<b>{cellValue}</b>';
                if (summary) {
                    summary.innerHTML = wjcCore.format(fmt, s);
                }
                // sort detail grid by date
                const sds = detailGrid.collectionView.sortDescriptions;
                sds.clear();
                sds.push(new wjcCore.SortDescription('date', false));
            }
        });
        // format cells in the detail grid
        detailGrid.formatItem.addHandler((s, e) => {
            if (e.panel == s.cells && customDetailsRef.current.checked) {
                let large = false, small = false, val = s.getCellData(e.row, e.col, false);
                switch (s.columns[e.col].binding) {
                    case 'sales':
                        large = val > 18;
                        small = val < 16;
                        break;
                    case 'downloads':
                        large = val > 80;
                        small = val < 60;
                        break;
                }
                wjcCore.toggleClass(e.cell, 'large-value', large);
                wjcCore.toggleClass(e.cell, 'small-value', small);
            }
        });
    });
    const formatItem = useEvent((s, e) => {
        // we are interested in the cells panel
        if (pivotGridRef.current && e.panel == pivotGridRef.current.cells) {
            // remove color by default
            let color = '';
            // format diff columns if custom formatting is on
            if (e.col % 2 == 1) {
                let value = pivotGridRef.current.getCellData(e.row, e.col, false), glyph = 'circle', span = ' <span style="font-size:120%" class="wj-glyph-{glyph}"></span>';
                color = '#d8b400';
                if (value != null) {
                    if (value < 0) { // negative variation
                        color = '#9f0000';
                        glyph = 'down';
                    }
                    else if (value > 0.05) { // positive variation
                        color = '#4c8f00';
                        glyph = 'up';
                    }
                    e.cell.innerHTML += span.replace('{glyph}', glyph);
                }
            }
            // apply cell color
            e.cell.style.color = color;
        }
    });
    const onShowDetailClick = () => {
        if (pivotGridRef.current) {
            let sel = pivotGridRef.current.selection;
            if (sel && sel.isValid) {
                pivotGridRef.current.showDetail(sel.row, sel.col);
            }
            else {
                alert('Please select a cell in the PivotGrid first.');
            }
        }
    };
    const customDetailsChange = () => {
        setCustomDetails(!customDetails);
    };
    return (<div className="container-fluid">
      <p>
        <button id="showDetail" className="btn btn-primary" onClick={onShowDetailClick}>
          Show Detail Dialog
        </button>
      </p>
      <p>
        The grid exposes the detail dialog through its
        <b>detailDialog</b> property, which can be used to customize
        the dialog as shown in this example.
      </p>
      <p>
        <label>
          Custom Detail Dialog
          <input id="customDetails" ref={customDetailsRef} type="checkbox" checked={customDetails} onChange={customDetailsChange}/>
        </label>
      </p>
      <Olap.PivotGrid itemsSource={ngFmt} isReadOnly={true} initialized={initializePivotGrid} formatItem={formatItem}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
