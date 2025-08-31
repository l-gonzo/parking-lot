import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wijmo from '@mescius/wijmo';
import { data } from './data';
const view = new wijmo.CollectionView(data, {
    sortDescriptions: ['country'] // sort by country
});
function App() {
    const formatData = (value, fmt) => {
        return wijmo.Globalize.format(value, fmt);
    };
    return (<div className="container-fluid">
      <ul>
        {view.items.map((item) => {
            return <li key={item.id}>
              <b>{item.country}</b> sales: {formatData(item.sales, 'n*')} (id: {item.id})
            </li>;
        })}
      </ul>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
