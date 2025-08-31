import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjCore from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const [customCSS, setCustomCSS] = useState(true);
    const wjTreeViewControlRef = useRef(null);
    const initTreeView = useEvent((ctl) => {
        wjTreeViewControlRef.current = ctl;
        wjCore.toggleClass(wjTreeViewControlRef.current.hostElement, 'custom-tree', customCSS);
    });
    const onCustomCSSClick = (e) => {
        wjCore.toggleClass(wjTreeViewControlRef.current.hostElement, 'custom-tree', (e.target).checked);
        setCustomCSS(!customCSS);
    };
    return (<div className="container-fluid">
      <div>
        <label>
          Bottom Border
          <input id="customCSS" type="checkbox" checked={customCSS} onClick={onCustomCSSClick}/>
        </label>
      </div>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initTreeView}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
