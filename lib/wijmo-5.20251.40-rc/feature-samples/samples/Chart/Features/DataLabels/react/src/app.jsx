import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as Chart from '@mescius/wijmo.react.chart';
import * as Input from '@mescius/wijmo.react.input';
import './app.css';
import { data, comboData, palette } from './data';
function App() {
    const [position, setPosition] = useState("Top");
    const [downloadsOnly, setDownloadsOnly] = useState(false);
    const [showLinesAndBorders, setShowLinesAndBorders] = useState(false);
    const theChartRef = useRef(null);
    const renderLabelCallback = useEvent((_, e) => {
        if (downloadsOnly && e.hitTestInfo.series.binding != '2016') {
            e.cancel = true; // labels only for the "downloads" series
        }
    });
    const chartInitialized = useEvent((flex) => {
        theChartRef.current = flex;
        flex.dataLabel.rendering.addHandler(renderLabelCallback);
    });
    const textChanged = useEvent((s) => {
        setPosition(s.text);
    });
    const showLinesAndBordersChanged = useEvent(() => {
        if (theChartRef.current) {
            let dl = theChartRef.current.dataLabel;
            dl.connectingLine = dl.border = !showLinesAndBorders;
        }
        setShowLinesAndBorders(!showLinesAndBorders);
    });
    const downloadsOnlyChanged = useEvent(() => {
        if (theChartRef.current) {
            setDownloadsOnly(!downloadsOnly);
            theChartRef.current.invalidate();
        }
    });
    return (<div className="container">
      <div className="form-group">
        <label>Label Position:
          <Input.ComboBox itemsSource={comboData} textChanged={textChanged} text={position}/>
        </label>
        <label>
          Lines/Borders:
          <input id="checkBoxLinesAndBorders" type="checkbox" checked={showLinesAndBorders} onChange={showLinesAndBordersChanged}/><br />
        </label>
        <label>
          2016 Only:
          <input id="checkBoxDownloadsOnly" type="checkbox" checked={downloadsOnly} onChange={downloadsOnlyChanged}/><br />
        </label>
        <div className="form-group">
          <Chart.FlexChart bindingX="country" itemsSource={data} tooltipContent="" header="Country GDP" initialized={chartInitialized} palette={palette}>
            <Chart.FlexChartSeries name="2014" binding="2014"/>
            <Chart.FlexChartSeries name="2015" binding="2015"/>
            <Chart.FlexChartSeries name="2016" binding="2016"/>
            <Chart.FlexChartDataLabel content="{value:n0,,}T" position={position}/>
          </Chart.FlexChart>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
