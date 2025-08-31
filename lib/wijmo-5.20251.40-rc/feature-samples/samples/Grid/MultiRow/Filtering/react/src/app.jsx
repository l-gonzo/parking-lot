import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import * as wjGridFilter from '@mescius/wijmo.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    const initialized = useEvent((filterMultirow) => {
        new wjGridFilter.FlexGridFilter(filterMultirow);
    });
    return (<div className="container-fluid">
      <wjGrid.MultiRow itemsSource={data.orders} layoutDefinition={data.ldThreeLines} initialized={initialized}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
