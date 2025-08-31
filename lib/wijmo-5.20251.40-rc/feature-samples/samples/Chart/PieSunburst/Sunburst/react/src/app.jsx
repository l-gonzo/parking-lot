import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjHierarchical from '@mescius/wijmo.react.chart.hierarchical';
import './app.css';
import { data, palette } from './data';
function App() {
    const initSunburst = useEvent((sender) => {
        sender.dataLabel.content = "{name}";
    });
    return (<div className="container-fluid">
      <wjHierarchical.Sunburst binding="value" bindingName="year, quarter, month" childItemsPath="items" isAnimated={true} selectionMode="Point" selectedItemPosition="Top" selectedItemOffset={0.3} initialized={initSunburst} itemsSource={data} palette={palette}>
        <wjChart.FlexPieDataLabel position="Center"/>
      </wjHierarchical.Sunburst>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
