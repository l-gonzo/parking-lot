import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import { data, palette } from './data';
function App() {
    const initPie = useEvent((sender) => {
        sender.dataLabel.content = "{value}M";
        sender.tooltip.content = '';
    });
    return (<div className="container-fluid">
      <wjChart.FlexPie header="Best-selling Mobile Phones Brands of 2017" bindingName="brand" binding="sales" selectionMode="Point" selectedItemPosition="Top" selectedItemOffset={0.2} isAnimated={true} initialized={initPie} itemsSource={data} palette={palette}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
