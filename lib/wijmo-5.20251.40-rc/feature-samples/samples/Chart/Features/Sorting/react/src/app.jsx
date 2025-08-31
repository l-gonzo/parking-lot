import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const theChartRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
    });
    const sortOnClick = (prop) => {
        let sd = theChartRef.current.collectionView.sortDescriptions;
        sd.clear();
        sd.push(new wjCore.SortDescription(prop, true));
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <p>
          Sort by:
          <button id="btnNone" className="btn btn-default" onClick={() => sortOnClick(null)}>None</button>
          <button id="btnCountry" className="btn btn-default" onClick={() => sortOnClick('country')}>Country</button>
          <button id="btnSales" className="btn btn-default" onClick={() => sortOnClick('sales')}>Sales</button>
          <button id="btnExpenses" className="btn btn-default" onClick={() => sortOnClick('expenses')}>Expenses</button>
          <button id="btnDownloads" className="btn btn-default" onClick={() => sortOnClick('downloads')}>Downloads</button>
        </p>
        <wjChart.FlexChart itemsSource={data} bindingX="country" initialized={initializeChart}>
          <wjChart.FlexChartSeries binding="sales" name="Sales"/>
          <wjChart.FlexChartSeries binding="expenses" name="Expenses"/>
          <wjChart.FlexChartSeries binding="downloads" name="Downloads"/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
