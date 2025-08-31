import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const [msg, setMsg] = useState('Ready');
    const onItemClicked = useEvent((s) => {
        setMsg(<p>Navigating to <b>** {s.selectedItem.header} **</b> </p>);
    });
    return (<div className="container-fluid">
      <div id="msg" className="msg">{msg}</div>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" itemClicked={onItemClicked}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
