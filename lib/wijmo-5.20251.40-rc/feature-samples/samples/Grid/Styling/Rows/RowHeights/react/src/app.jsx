import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <h3>
        Default Cell Padding: 3px
      </h3>
      <wjcGrid.FlexGrid itemsSource={data}/>
      <h3>
        Custom Cell Padding: 8px
      </h3>
      <wjcGrid.FlexGrid id="theGridTallRows" itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
