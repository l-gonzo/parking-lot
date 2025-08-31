import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const onFormatItem = useEvent((s, e) => {
        if (e.dataItem.newItem) {
            let img = wjCore.createElement('<img class="new-icon" src="resources/new.png">');
            e.element.appendChild(img);
        }
    });
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" showCheckboxes={true} checkedMemberPath="checked" formatItem={onFormatItem}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
