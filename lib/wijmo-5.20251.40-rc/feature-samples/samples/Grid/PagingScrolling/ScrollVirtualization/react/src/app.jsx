import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data, getData } from './data';
function App() {
    const [rowCount, setRowCount] = useState(0);
    const [cellCount, setCellCount] = useState(0);
    const initializeGrid = useEvent((flex) => {
        setRowCount(flex.rows.length);
        setCellCount(flex.hostElement.querySelectorAll('.wj-cell').length);
        flex.updatedView.addHandler((s) => {
            setRowCount(flex.rows.length);
            setCellCount(flex.hostElement.querySelectorAll('.wj-cell').length);
        });
        flex.scrollPositionChanged.addHandler((s) => {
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
    const addData = (data, cnt) => {
        let more = getData(cnt, data.length);
        for (let i = 0; i < more.length; i++) {
            data.push(more[i]);
        }
    };
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid initialized={initializeGrid} itemsSource={data}/>
      <p>
        The grid now has <span id='rowCount'>{rowCount}</span> rows and
        {' '}<span id='cellCount'>{cellCount}</span> cell elements.
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
