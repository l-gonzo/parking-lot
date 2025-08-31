import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const [logBase, setLogBase] = useState(10);
    const changeLogBase = (chk) => {
        setLogBase(chk.target.checked ? 10 : null);
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="logScale">Log Scale</label>
        <input id="logScale" type="checkbox" defaultChecked onClick={changeLogBase}/>
        <wjChart.FlexChart itemsSource={data} chartType="Bubble" bindingX="pop" tooltipContent="&lt;b&gt;{country}&lt;/b&gt;:&lt;br/&gt;{pci:n0} US$/year/capita">
          <wjChart.FlexChartLegend position="None"/>
          <wjChart.FlexChartSeries name="GDP" binding="gdp,pci"/>
          <wjChart.FlexChartAxis wjProperty="axisX" title="Population (millions)" axisLine={true} format="g4,," logBase={logBase}/>
          <wjChart.FlexChartAxis wjProperty="axisY" title="GDP (US$ billions)" format="g4," logBase={logBase}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
