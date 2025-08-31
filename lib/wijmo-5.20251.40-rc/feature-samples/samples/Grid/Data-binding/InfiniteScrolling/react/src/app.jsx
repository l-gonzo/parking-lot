import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data, getData } from './data';
function App() {
    const [rowCount, setRowCount] = useState('');
    const [cellCount, setCellCount] = useState('');
    const flexInitialized = useEvent((flexgrid) => {
        setRowCount(flexgrid.rows.length.toString());
        setCellCount(flexgrid.hostElement.querySelectorAll(".wj-cell").length.toString());
        flexgrid.updatedView.addHandler(() => {
            setRowCount(flexgrid.rows.length.toString());
            setCellCount(flexgrid.hostElement.querySelectorAll(".wj-cell").length.toString());
        });
        flexgrid.scrollPositionChanged.addHandler((s) => {
            // if we're close to the bottom, add 20 items
            if (s.viewRange.bottomRow >= s.rows.length - 1) {
                let view = s.collectionView;
                let index = view.currentPosition; // keep position in case the view is sorted
                addData(data, 20);
                view.refresh();
                view.currentPosition = index;
            }
        });
    });
    const addData = useEvent((data, cnt) => {
        let more = getData(cnt, data.length);
        for (let i = 0; i < more.length; i++) {
            data.push(more[i]);
        }
    });
    return (<main className="container-fluid">
      <wjGrid.FlexGrid initialized={flexInitialized} itemsSource={data}/>
      <p>
        The grid now has <span id="rowCount">{rowCount}</span>
        {' '}rows and <span id="cellCount">{cellCount}</span> cell
        elements.
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
