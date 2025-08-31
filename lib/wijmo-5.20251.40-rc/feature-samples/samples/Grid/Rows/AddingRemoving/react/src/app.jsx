import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [grid, setGrid] = useState({
        data: null,
        newRowAtTop: false,
        instance: null
    });
    const gridRef = useRef(null);
    const initData = useEvent((grid) => {
        setGrid(Object.assign(Object.assign({}, grid), { instance: grid, data }));
    });
    const onValueChanged = (evt) => {
        grid.instance.newRowAtTop = evt.target.checked;
    };
    return (<main className="container-fluid">
      <label>
        newRowAtTop
        <input onChange={onValueChanged} type="checkbox"/>
      </label>
      <wjcGrid.FlexGrid initialized={initData} allowAddNew={true} allowDelete={true} itemsSource={grid.data} newRowAtTo={grid.newRowAtTop}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
