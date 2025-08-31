import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    const flexRef = useRef(null);
    const initializeGrid = useEvent((flex) => {
        flexRef.current = flex;
        flex.formatItem.addHandler((s, e) => {
            if (e.panel == s.cells && s.columns[e.col].binding == 'last') {
                let row = s.rows[e.row];
                let item = s.rows[e.row].dataItem;
                e.cell.innerHTML = row instanceof wjGrid.GroupRow
                    ? wjcCore.format('&nbsp;&nbsp;<b>{name}</b>', item)
                    : wjcCore.format('{first} <b>{last}</b>', item);
            }
        });
        // create the fast scroller element
        let theScroller = document.createElement('div');
        theScroller.classList.add('fast-scroller');
        for (let i = 65; i <= 90; i++) {
            let initial = wjcCore.createElement('<div>' + String.fromCharCode(i) + '</div>');
            theScroller.appendChild(initial);
        }
        flexRef.current.hostElement.lastElementChild.appendChild(theScroller);
        theScroller.addEventListener('mousedown', (e) => {
            // get initial we're looking for
            let initial = (e.target).textContent;
            scrollTo(initial);
            e.preventDefault();
        });
        //
        // allow scrolling by typing the initial as well
        flexRef.current.hostElement.addEventListener('keypress', (e) => {
            scrollTo(String.fromCharCode(e.keyCode));
        });
    });
    const scrollTo = (initial) => {
        if (initial.length == 1) {
            const flex = flexRef.current;
            initial = initial.toUpperCase();
            for (let i = 0; i < flex.rows.length; i++) {
                let row = flex.rows[i];
                if (row instanceof wjGrid.GroupRow && row.dataItem.name == initial) {
                    let rc = flex.cells.getCellBoundingRect(i, 0, true);
                    let pt = flex.scrollPosition;
                    wjcCore.animate((pct) => {
                        let y = (pt.y * (1 - pct)) + (-rc.top * pct);
                        flex.scrollPosition = new wjcCore.Point(pt.x, y);
                    }, 300);
                    break;
                }
            }
        }
    };
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid headersVisibility="None" alternatingRowStep={0} isReadOnly={true} initialized={initializeGrid} itemsSource={data}>
        <wjcGrid.FlexGridColumn binding="last" width="*"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
