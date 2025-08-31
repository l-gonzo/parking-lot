import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import * as wjChartAnnotation from '@mescius/wijmo.react.chart.annotation';
import { data, palette } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} bindingX="date" chartType="SplineArea" palette={palette}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisY" min={797}/>
        <wjChart.FlexChartSeries binding="close" name="Alphabet Inc"/>
        <wjChartAnnotation.FlexChartAnnotationLayer>
          <wjChartAnnotation.FlexChartAnnotation type='Rectangle' attachment="DataIndex" pointIndex={33} position="Top" tooltip="Something <b>negative</b><br/>happened today..." content="N" width={20} height={20} style={{ fill: '#01DFD7', stroke: '#000000' }}/>
          <wjChartAnnotation.FlexChartAnnotation type='Rectangle' attachment="DataIndex" pointIndex={27} position="Top" tooltip="Something <b>positive</b><br/>happened today..." content="P" width={20} height={20} style={{ fill: '#01DFD7', stroke: '#000000' }}/>
          <wjChartAnnotation.FlexChartAnnotation type='Image' href="https://maps.google.com/mapfiles/marker_green.png" width={15} point={{ x: new Date(2017, 1, 7), y: 800 }} height={30} attachment="DataCoordinate" tooltip="Time to buy!"/>
          <wjChartAnnotation.FlexChartAnnotation type='Image' href="https://maps.google.com/mapfiles/marker_yellow.png" width={15} point={{ x: new Date(2017, 1, 24), y: 800 }} height={30} attachment="DataCoordinate" tooltip="Turbulence ahead..."/>
          <wjChartAnnotation.FlexChartAnnotation type='Image' href="https://maps.google.com/mapfiles/marker_green.png" width={15} point={{ x: new Date(2017, 2, 5), y: 800 }} height={30} attachment="DataCoordinate" tooltip="All is fine again..."/>
        </wjChartAnnotation.FlexChartAnnotationLayer>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
