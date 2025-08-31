import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjRadar from '@mescius/wijmo.react.chart.radar';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    const initialized = useEvent((theChart) => {
        setTimeout(function () {
            theChart.itemsSource = data;
        }, 200);
    });
    return (<div className="container-fluid">
      <wjRadar.FlexRadar initialized={initialized} bindingX="longitude" palette={palette}>
        <wjRadar.FlexRadarAxis wjProperty="axisY" min={0} max={100} majorUnit={25}/>
        <wjRadar.FlexRadarSeries binding="latitude1"/>
        <wjRadar.FlexRadarSeries binding="latitude2"/>
        <wjChartAnimate.FlexChartAnimation easing="EaseInOutBounce" animationMode="Series" duration={500}/>
      </wjRadar.FlexRadar>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
