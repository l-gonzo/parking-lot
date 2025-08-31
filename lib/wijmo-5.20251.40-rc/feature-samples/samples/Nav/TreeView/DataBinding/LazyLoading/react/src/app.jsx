import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const lazyLoadFunction = useEvent((node, callback) => {
        setTimeout(function () {
            // simulate http delay
            var result = [
                // simulate result
                { header: "Another lazy node...", items: [] },
                { header: "A non-lazy node without children" },
                {
                    header: "A non-lazy node with child nodes",
                    items: [{ header: "hello" }, { header: "world" }]
                }
            ];
            callback(result); // return result to control
        }, 2500); // 2.5sec http delay
    });
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" lazyLoadFunction={lazyLoadFunction}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
