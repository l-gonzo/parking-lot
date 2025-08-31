import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnnotation from '@mescius/wijmo.react.chart.annotation';
import './app.css';
import { data } from './data';
function App() {
    const initChart = useEvent((sender) => {
        sender.dataLabel.content = customDataLabel;
        sender.tooltip.content = customTooltip;
    });
    const customTooltip = (ht) => {
        let item = ht.item;
        return `<b>Movie:</b> ${item.movie} </br><b>Grossing:</b> ${item.gross}</br><b>rating:</b> ${item.rating}`;
    };
    const customDataLabel = (ht) => {
        return ht.item.movie;
    };
    return (<div className="container-fluid">
      <wjChart.FlexChart chartType="Scatter" initialized={initChart}>
        <wjChart.FlexChartAxis wjProperty="axisY" labels={false} min={6} max={9} axisLine={true} majorGrid={false} origin={400000} majorUnit={1.5}/>
        <wjChart.FlexChartAxis wjProperty="axisX" labels={false} min={0} max={800000} axisLine={true} majorUnit={200000} origin={7.5}/>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartDataLabel connectingLine={true} offset={10}/>
        <wjChart.FlexChartSeries name="data" itemsSource={data} bindingX="gross" binding="rating"/>
        <wjChartAnnotation.FlexChartAnnotationLayer>
          <wjChartAnnotation.FlexChartAnnotation type="Text" attachment="DataCoordinate" text="Lower Grossing, Higher Rating" position={2} point={{ x: 200000, y: 9 }}/>
          <wjChartAnnotation.FlexChartAnnotation type="Text" attachment="DataCoordinate" text="Higher Grossing, Higher Rating" position={2} point={{ x: 600000, y: 9 }}/>
          <wjChartAnnotation.FlexChartAnnotation type="Text" attachment="DataCoordinate" text="Lower Grossing, Lower Rating" point={{ x: 200000, y: 6 }}/>
          <wjChartAnnotation.FlexChartAnnotation type="Text" attachment="DataCoordinate" text="Higher Grossing, Lower Rating" point={{ x: 600000, y: 6 }}/>
        </wjChartAnnotation.FlexChartAnnotationLayer>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
