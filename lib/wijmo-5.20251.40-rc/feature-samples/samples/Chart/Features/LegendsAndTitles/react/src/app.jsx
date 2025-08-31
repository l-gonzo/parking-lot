import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { addClass, toggleClass } from '@mescius/wijmo';
import * as Chart from '@mescius/wijmo.react.chart';
import * as Input from '@mescius/wijmo.react.input';
import './app.css';
import { data, palette } from './data';
function App() {
    const [header, setHeader] = useState('My Great Chart');
    const [footer, setFooter] = useState('powered by Wijmo\'s FlexChart');
    const [xTitle, setXTitle] = useState('country');
    const [yTitle, setYTitle] = useState('values/units');
    const [customTitles, setCustomTitles] = useState(true);
    const [customLegend, setCustomLegend] = useState(true);
    const [reverseLegends, setReverseLegends] = useState(false);
    const [legendPositionSource, setLegendPositionSource] = useState(['None', 'Left', 'Top', 'Right', 'Bottom', 'TopLeft', 'TopRight', 'BottomLeft', 'BottomRight', 'LeftTop', 'LeftBottom', 'RightTop', 'RightBottom']);
    const [legendPosition, setLegendPosition] = useState('Left');
    const theChartRef = useRef(null);
    const chartInitialized = useEvent((chart) => {
        theChartRef.current = chart;
        addClass(chart.hostElement, 'custom-titles custom-legend');
    });
    const headerChanged = useEvent((combo) => {
        setHeader(combo.text);
    });
    const footerChanged = useEvent((combo) => {
        setFooter(combo.text);
    });
    const xTitleChanged = useEvent((combo) => {
        setXTitle(combo.text);
    });
    const yTitleChanged = useEvent((combo) => {
        setYTitle(combo.text);
    });
    const customTitlesChanged = () => {
        setCustomTitles(!customTitles);
        if (theChartRef.current) {
            toggleClass(theChartRef.current.hostElement, 'custom-titles');
        }
    };
    const customLegendChanged = () => {
        setCustomLegend(!customLegend);
        if (theChartRef.current) {
            toggleClass(theChartRef.current.hostElement, 'custom-legend');
        }
    };
    const reverseLegendsChanged = () => {
        setReverseLegends(!reverseLegends);
    };
    const legendPositionChanged = useEvent((combo) => {
        setLegendPosition(combo.text);
    });
    return (<div className="container-fluid">
      <div>
        <label>Header:</label>
        <Input.ComboBox textChanged={headerChanged} text={header}>
        </Input.ComboBox>
      </div>

      <div>
        <label>Footer:</label>
        <Input.ComboBox textChanged={footerChanged} text={footer}>
        </Input.ComboBox>
      </div>

      <div>
        <label>X-Axis Title:</label>
        <Input.ComboBox textChanged={xTitleChanged} text={xTitle}>
        </Input.ComboBox>
      </div>

      <div>
        <label>Y-Axis Title:</label>
        <Input.ComboBox textChanged={yTitleChanged} text={yTitle}>
        </Input.ComboBox>
      </div>

      <div>
        <label htmlFor="customTitles">Custom Titles: </label>
        <input id="customTitles" type="checkbox" checked={customTitles} onChange={customTitlesChanged}/>
      </div>

      <div>
        <label htmlFor="customLegend">Custom Legend: </label>
        <input id="customLegend" type="checkbox" checked={customLegend} onChange={customLegendChanged}/>
      </div>

      <div>
        <label htmlFor="reverseLegends">Reverse Legends: </label>
        <input id="reverseLegends" type="checkbox" checked={reverseLegends} onChange={reverseLegendsChanged}/>
      </div>

      <div>
        <label>Legend Position: </label>
        <Input.ComboBox itemsSource={legendPositionSource} textChanged={legendPositionChanged} text={legendPosition}>
        </Input.ComboBox>
      </div>

      <div className="form-group">
        <Chart.FlexChart header={header} footer={footer} bindingX="country" palette={palette} itemsSource={data} initialized={chartInitialized}>
          <Chart.FlexChartAxis wjProperty="axisX" title={xTitle}/>
          <Chart.FlexChartAxis wjProperty="axisY" title={yTitle}/>
          <Chart.FlexChartSeries binding="sales" name="Sales"/>
          <Chart.FlexChartSeries binding="expenses" name="Expenses"/>
          <Chart.FlexChartSeries binding="downloads" name="Downloads"/>
          <Chart.FlexChartLegend position={legendPosition} reverse={reverseLegends}/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
