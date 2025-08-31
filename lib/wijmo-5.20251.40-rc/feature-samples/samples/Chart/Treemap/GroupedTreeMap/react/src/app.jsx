import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjHierarchical from '@mescius/wijmo.react.chart.hierarchical';
import { data, palette } from './data';
function App() {
    const initTreemap = useEvent((sender) => {
        sender.dataLabel.content = "{name}";
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <wjHierarchical.TreeMap binding="sales" bindingName={['category', 'subCategory']} itemsSource={data} palette={palette} initialized={initTreemap}/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
