import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const onNodeEditStarting = useEvent((s, e) => {
        if (e.node.hasChildren) {
            e.cancel = true;
        }
    });
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" isReadOnly={false} nodeEditStarting={onNodeEditStarting}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
