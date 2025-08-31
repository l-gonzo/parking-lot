import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjHierarchical from '@mescius/wijmo.react.chart.hierarchical';
import './app.css';
import { data, palette } from './data';
function App() {
    const [maxDepth, setMaxDepth] = useState(1);
    const initTreemap = useEvent((sender) => {
        sender.dataLabel.content = "{name}";
    });
    const maxDepthChanged = useEvent((s) => {
        if (s.value >= s.min && s.value <= s.max) {
            setMaxDepth(s.value);
        }
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label>Max Depth</label>
        <wjInput.InputNumber min={0} max={4} step={1} format="n0" value={maxDepth} valueChanged={maxDepthChanged}/>
      </div>
      <div className="form-group">
        <wjHierarchical.TreeMap binding="sales" bindingName="type" childItemsPath="items" initialized={initTreemap} itemsSource={data} palette={palette} maxDepth={maxDepth}>
        </wjHierarchical.TreeMap>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
