import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { TreeView } from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <TreeView dir="rtl" displayMemberPath="header" childItemsPath="items" itemsSource={data}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
