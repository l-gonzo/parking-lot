import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import * as wjAnnotation from '@mescius/wijmo.chart.annotation';
import './app.css';
import { data, annotation } from './data';
function App() {
    const annotationLayerRef = useRef(null);
    const initializeFlexGrid = (flexChart) => {
        annotationLayerRef.current = new wjAnnotation.AnnotationLayer(flexChart, annotation);
    };
    return (<div className="container">
      <div className="form-group">
        <Chart.FlexChart initialized={initializeFlexGrid} itemsSource={data} chartType="Line" bindingX="date">
          <Chart.FlexChartSeries binding="sale"/>
          <Chart.FlexChartLegend position="Left"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
