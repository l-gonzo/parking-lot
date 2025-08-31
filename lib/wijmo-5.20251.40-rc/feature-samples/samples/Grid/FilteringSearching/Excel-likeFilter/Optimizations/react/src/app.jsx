import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import * as wjcGridFilter from '@mescius/wijmo.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    const filterRef = useRef(null);
    const initialized = (sender) => {
        filterRef.current = sender;
        // ratings are values from 0 to 5
        let filterRating = filterRef.current.getColumnFilter("rating");
        filterRating.valueFilter.uniqueValues = [0, 1, 2, 3, 4, 5];
        // limit number of values shown in sales filter
        let filterSales = filterRef.current.getColumnFilter("sales");
        filterSales.valueFilter.maxValues = 20;
        // filter expenses only by condition
        let filterExpenses = filterRef.current.getColumnFilter("expenses");
        filterExpenses.filterType = wjcGridFilter.FilterType.Condition;
    };
    return (<main className="container-fluid">
      <wjGrid.FlexGrid itemsSource={data}>
        <wjFilter.FlexGridFilter initialized={initialized}/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
