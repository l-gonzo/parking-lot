import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjHierarchical from '@mescius/wijmo.react.chart.hierarchical';
import { data, palette } from './data';
function App() {
    const [type, setType] = useState('Squarified');
    const initTreemap = useEvent((sender) => {
        sender.dataLabel.content = "{name}";
    });
    const menuItemClicked = useEvent((menu) => {
        setType(menu.selectedValue);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <wjInput.Menu header="Type" value={type} itemClicked={menuItemClicked}>
          <wjInput.MenuItem value="Squarified">Squarified</wjInput.MenuItem>
          <wjInput.MenuItem value="Horizontal">Horizontal</wjInput.MenuItem>
          <wjInput.MenuItem value="Vertical">Vertical</wjInput.MenuItem>
        </wjInput.Menu>
        <wjHierarchical.TreeMap binding="sales" bindingName={['category', 'subCategory']} type={type} initialized={initTreemap} itemsSource={data} palette={palette}>
        </wjHierarchical.TreeMap>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
