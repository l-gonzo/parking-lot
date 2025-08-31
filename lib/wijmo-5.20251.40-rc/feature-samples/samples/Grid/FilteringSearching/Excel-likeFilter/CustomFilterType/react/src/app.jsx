import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import * as wjcGridFilter from '@mescius/wijmo.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    const filterRef = useRef(null);
    const initialized = useEvent((filter) => {
        filterRef.current = filter;
        filterRef.current.defaultFilterType = wjcGridFilter.FilterType.Condition;
        filterRef.current.showSortButtons = false;
    });
    return (<main className="container-fluid">
      <wjGrid.FlexGrid allowSorting={false} itemsSource={data}>
        <wjFilter.FlexGridFilter initialized={initialized}/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
