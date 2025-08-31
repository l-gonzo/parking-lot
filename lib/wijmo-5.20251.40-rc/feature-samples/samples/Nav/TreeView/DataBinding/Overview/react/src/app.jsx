import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const [selectionMsg, setSelectionMsg] = useState(null);
    const [clickMsg, setClickMsg] = useState(null);
    const onSelectedItemChanged = (s) => {
        setSelectionMsg(<p> You selected item <b>{s.selectedItem.header}</b></p>);
    };
    const onItemClicked = (s) => {
        setClickMsg(<p> You clicked item <b>{s.selectedItem.header}</b></p>);
    };
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" itemClicked={onItemClicked} selectedItemChanged={onSelectedItemChanged}/>
      <div id="selection">{selectionMsg}</div>
      <div id="click">{clickMsg}</div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
