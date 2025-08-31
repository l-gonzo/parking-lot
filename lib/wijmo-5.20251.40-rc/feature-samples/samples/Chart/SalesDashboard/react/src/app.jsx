import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
import { data } from './data';
function App() {
    const [chartData, setChartData] = useState(data.month);
    const [pieData, setPieData] = useState(data.category);
    const [bulletsData, setBulletsData] = useState(data.category);
    const [pieHeader, setPieHeader] = useState('2018 Product Sales');
    const theChartRef = useRef(null);
    const thePieRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
    });
    const initializePie = useEvent((flex) => {
        flex.dataLabel.content = function (ht) {
            let sum = ht.chart.itemsSource.map((c) => c.actual).reduce((sum, cur) => sum + cur);
            return `${wjCore.Globalize.format(ht.value / sum, 'p0')}`;
        };
        thePieRef.current = flex;
    });
    const chartSelectionChanged = useEvent(() => {
        var selIndex = theChartRef.current._selectionIndex;
        if (selIndex == null || selIndex == -1) {
            setPieData(data.category);
            setBulletsData(data.category);
            setPieHeader('2018 Product Sales');
        }
        else {
            let d = data.month[selIndex];
            setPieData(d.items);
            setBulletsData(d.items);
            setPieHeader(d.month + ' Product Sales');
        }
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <div className="row">
          <wjChart.FlexChart header="2018 Annual Sales" bindingX="month" selectionMode="Point" initialized={initializeChart} itemsSource={chartData} selectionChanged={chartSelectionChanged}>
            <wjChart.FlexChartLegend position="None"/>
            <wjChart.FlexChartSeries binding="actual" name="Sales"/>
          </wjChart.FlexChart>
        </div>
        <div className="row">
          <div className="col">
            <wjChart.FlexPie header={pieHeader} bindingName="category" binding="actual" itemsSource={pieData} initialized={initializePie}>
              <wjChart.FlexChartLegend position="Bottom"/>
            </wjChart.FlexPie>
          </div>
          <div className="col">
            <ul className="bullets">
              {bulletsData.map((item) => {
            return <li key={item}>
                    <label>{item.category}</label>
                    <wjGauge.BulletGraph showText="Value" target={item.target} max={item.max} good={item.good} bad={item.bad} value={item.actual}>
                    </wjGauge.BulletGraph>
                  </li>;
        })}
            </ul>
          </div>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
