import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wjCore from '@mescius/wijmo';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    const [view, setView] = useState(null);
    useEffect(() => {
        setView(new wjCore.CollectionView(data, {
            sortDescriptions: ["customer", "country"]
        }));
    }, []);
    return (<main className="container-fluid">
      <FlexGrid itemsSource={view} autoGenerateColumns={false} alternatingRowStep={0} mergeManager={new RestrictedMergeManager()}>
        <FlexGridColumn binding="country" header="Country" allowMerging={true}/>
        <FlexGridColumn binding="customer" header="Customer" allowMerging={true}/>
        <FlexGridColumn binding="downloads" header="Downloads"/>
        <FlexGridColumn binding="sales" header="Sales"/>
        <FlexGridColumn binding="expenses" header="Expenses"/>
      </FlexGrid>
    </main>);
}
class RestrictedMergeManager extends wjGrid.MergeManager {
    getMergedRange(p, r, c, clip = true) {
        //
        // create basic cell range
        var rng = null;
        //
        // start with single cell
        rng = new wjGrid.CellRange(r, c);
        var pcol = c > 0 ? c - 1 : c;
        //
        // get reference values to use for merging
        var val = p.getCellData(r, c, false);
        var pval = p.getCellData(r, pcol, false);
        //
        // expand up
        while (rng.row > 0 &&
            p.getCellData(rng.row - 1, c, false) == val &&
            p.getCellData(rng.row - 1, pcol, false) == pval) {
            rng.row--;
        }
        //
        // expand down
        while (rng.row2 < p.rows.length - 1 &&
            p.getCellData(rng.row2 + 1, c, false) == val &&
            p.getCellData(rng.row2 + 1, pcol, false) == pval) {
            rng.row2++;
        }
        //
        // don't bother with single-cell ranges
        if (rng.isSingleCell) {
            rng = null;
        }
        //
        // done
        return rng;
    }
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
