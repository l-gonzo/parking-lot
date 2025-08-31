import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <p>This grid has a max-height set to 150 pixels:</p>
      <wjcGrid.FlexGrid itemsSource={data} style={{ maxHeight: "150px" }}/>
      <p>
        And this grid is as tall as necessary to show all its
        content without vertical scrollbars:
      </p>
      <wjcGrid.FlexGrid itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
