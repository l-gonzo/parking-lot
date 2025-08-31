import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
import { AccessibilityExtender } from './accessibility-extender';
function App() {
    const toSearch = useRef(null);
    const flex = useRef(null);
    const acX = useRef(null);
    const initializeGrid = useEvent((ctl) => {
        flex.current = ctl;
        ctl.sortedColumn.addHandler((s, e) => {
            var col = s.columns[e.col];
            acX.current.alert("column " +
                col.header +
                " sorted in " +
                (col.currentSort == "+" ? "ascending" : "descending") +
                " order");
        });
        acX.current = new AccessibilityExtender(flex.current);
        const node = document.querySelector("#filter");
        if (node) {
            node.addEventListener("input", (e) => {
                clearTimeout(toSearch.current);
                toSearch.current = setTimeout(() => {
                    let target = e.target;
                    let search = target.value, rx = new RegExp(search, "i");
                    flex.current.collectionView.filter = (item) => {
                        return !search || JSON.stringify(item).match(rx) != null;
                    };
                    // notify users that a filter was applied
                    setTimeout(() => {
                        let msg = search
                            ? "grid filtered on " + search
                            : "filter removed";
                        msg += ": " + flex.current.rows.length + " items displayed";
                        acX.current.alert(msg);
                    }, 200);
                }, 900);
            });
        }
    });
    return (<main className="container-fluid">
      <div className="input-group">
        <div className="input-group-addon">
          <span className="glyphicon glyphicon-search"></span>
        </div>
        <input type="text" className="form-control" id="filter" placeholder="filter"/>
      </div>
      <wjGrid.FlexGrid alternatingRowStep={0} selectionMode="ListBox" itemsSource={data} initialized={initializeGrid}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
