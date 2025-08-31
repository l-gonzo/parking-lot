import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data, path, items } from './data';
function App() {
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath={path} childItemsPath={items}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
