import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcCore from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const [logText, setLogText] = useState('please select a range on the grid');
    const viewRef = useRef(new wjcCore.CollectionView(data, {
        groupDescriptions: ["country"] // group data by country
    }));
    const flexInitialized = useEvent((flexgrid) => {
        flexgrid.selectionChanged.addHandler(() => {
            if (!flexgrid.selection.isSingleCell) {
                let stats = getSelectionStats(flexgrid);
                let fmt = stats.sum != null
                    ? "Avg: <b>{avg:n2}</b>, Count: <b>{cnt:n0}</b>, Sum: <b>{sum:n2}</b>"
                    : "Count: {cnt:n2}";
                setLogText(wjcCore.format(fmt, stats));
            }
            else {
                setLogText("please select a range on the grid");
            }
        });
    });
    const getSelectionStats = (grid) => {
        let sel = grid.selection, cnt = 0, ncnt = 0, sum = 0;
        for (let r = sel.topRow; r <= sel.bottomRow; r++) {
            for (let c = sel.leftCol; c <= sel.rightCol; c++) {
                let val = grid.cells.getCellData(r, c, false);
                if (val != null) {
                    cnt++;
                    if (wjcCore.isNumber(val)) {
                        ncnt++;
                        sum += val;
                    }
                }
            }
        }
        return {
            cnt: cnt,
            sum: ncnt > 0 ? sum : null,
            avg: ncnt > 0 ? sum / ncnt : null
        };
    };
    return (<main className="container-fluid">
      <div dangerouslySetInnerHTML={{ __html: logText }} className="log">
      </div>
      <wjGrid.FlexGrid initialized={flexInitialized} itemsSource={viewRef.current}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
