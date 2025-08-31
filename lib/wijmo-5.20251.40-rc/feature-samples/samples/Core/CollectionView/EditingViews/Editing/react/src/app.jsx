import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import { data } from './data';
const view = new wijmo.CollectionView(data, {
    sortDescriptions: ["country"]
});
function App() {
    return (<div className="container-fluid">
      <wjGrid.FlexGrid itemsSource={view}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
