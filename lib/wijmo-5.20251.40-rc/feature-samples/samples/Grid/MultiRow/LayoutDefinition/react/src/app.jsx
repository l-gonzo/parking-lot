import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import './app.css';
import { data } from './data';
function App() {
    const [currentLayout, setCurrentLayout] = useState(data.layoutDefs.currentItem);
    useEffect(() => {
        data.layoutDefs.currentChanged.addHandler(() => {
            setCurrentLayout(data.layoutDefs.currentItem);
        });
    }, []);
    return (<div className="container-fluid">
      <label>
        Layout option:
        <wjInput.ComboBox itemsSource={data.layoutDefs} displayMemberPath="name"/>
      </label>
      <p>{currentLayout.description}</p>
      <wjGrid.MultiRow itemsSource={data.orders} layoutDefinition={currentLayout.def}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
