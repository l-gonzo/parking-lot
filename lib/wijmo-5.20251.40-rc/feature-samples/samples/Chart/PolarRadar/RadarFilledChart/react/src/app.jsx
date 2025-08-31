import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as chart from '@mescius/wijmo.chart';
import * as wjRadar from '@mescius/wijmo.react.chart.radar';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data } from './data';
function App() {
    const initialized = useEvent((theChart) => {
        setTimeout(function () {
            theChart.itemsSource = data;
        }, 200);
    });
    return (<div className="container-fluid">
      <wjRadar.FlexRadar initialized={initialized} palette={chart.Palettes.cocoa} bindingX="country" chartType="Area">
        <wjRadar.FlexRadarAxis wjProperty="axisY" min={0} max={100}/>
        <wjRadar.FlexRadarSeries binding="sales" name="Sales"/>
        <wjRadar.FlexRadarSeries binding="downloads" name="Downloads"/>
        <wjChartAnimate.FlexChartAnimation easing="Swing" animationMode="Series" duration={500}/>
      </wjRadar.FlexRadar>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
