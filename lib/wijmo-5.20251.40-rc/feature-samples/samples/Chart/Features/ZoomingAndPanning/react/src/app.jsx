import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartInteraction from '@mescius/wijmo.react.chart.interaction';
import './app.css';
import { data } from './data';
function App() {
    const [action, setAction] = useState("Zoom");
    const [axes, setAxes] = useState("XY");
    const [canReset, setCanReset] = useState(false);
    const [isTouch, setIsTouch] = useState(navigator.userAgent.match(/iPad/i) != null || /Android/i.test(navigator.userAgent));
    const theChartRef = useRef(null);
    const chartGesturesRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        theChartRef.current.axisX.axisLine = false;
    });
    const initializeGestures = useEvent((gestures) => {
        setTimeout(() => {
            gestures.posX = 0.5;
            gestures.posY = 0.5;
            gestures.scaleX = 0.5;
            gestures.scaleY = 0.5;
            chartGesturesRef.current = gestures;
            setTimeout(() => setCanReset(false), 100);
        }, 100);
    });
    const actionChanged = useEvent((menu) => {
        if (!menu.selectedValue) {
            return;
        }
        setAction(menu.selectedValue);
    });
    const axesChanged = useEvent((menu) => {
        if (!menu.selectedValue) {
            return;
        }
        setAxes(menu.selectedValue);
    });
    const rangeChanged = useEvent(() => {
        if (chartGesturesRef.current) {
            setCanReset(true);
        }
    });
    const reset = () => {
        if (chartGesturesRef.current) {
            chartGesturesRef.current.reset();
        }
        setTimeout(() => setCanReset(false), 100);
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <wjChart.FlexChart itemsSource={data} bindingX="date" chartType="Candlestick" initialized={initializeChart}>
          <wjChart.FlexChartAxis wjProperty="axisX" axisLine={false} rangeChanged={rangeChanged}/>
          <wjChart.FlexChartAxis wjProperty="axisY" rangeChanged={rangeChanged}/>
          <wjChart.FlexChartSeries binding="high,low,open,close" name="Alphabet Inc" symbolSize={4}/>
          <wjChart.FlexChartLegend position="None"/>
          <wjChartInteraction.FlexChartGestures initialized={initializeGestures} mouseAction={action} interactiveAxes={axes}/>
        </wjChart.FlexChart>
        <wjInput.Menu value={action} header='Mouse Action' itemClicked={actionChanged}>
          <wjInput.MenuItem value="Zoom">Zoom</wjInput.MenuItem>
          <wjInput.MenuItem value="Pan">Pan</wjInput.MenuItem>
        </wjInput.Menu>
        <wjInput.Menu value={axes} header='Interactive Axes' itemClicked={axesChanged}>
          <wjInput.MenuItem value="X">X</wjInput.MenuItem>
          <wjInput.MenuItem value="Y">Y</wjInput.MenuItem>
          <wjInput.MenuItem value="XY">XY</wjInput.MenuItem>
        </wjInput.Menu>
        <button id="btnReset" className="btn btn-default" hidden={isTouch} disabled={!canReset} onClick={reset}>Reset Zoom</button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
