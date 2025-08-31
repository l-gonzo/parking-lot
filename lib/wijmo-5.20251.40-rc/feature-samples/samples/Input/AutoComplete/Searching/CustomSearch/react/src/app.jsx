import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const itemsSourceFunction = useEvent((query, max, callback) => {
        // empty query? no results
        if (!query) {
            callback(null);
            return;
        }
        // find items that start with the user input
        let allItems = data, queryItems = [], rx = new RegExp('^' + query, 'i');
        for (let i = 0; i < allItems.length && queryItems.length < max; i++) {
            if (rx.test(allItems[i].country)) {
                queryItems.push(allItems[i]);
            }
        }
        callback(queryItems);
    });
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theAutoComplete">Default:</label>
        <wjInput.AutoComplete id="theAutoComplete" displayMemberPath="country" itemsSource={data}/>
      </div>
      <div className="form-group">
        <label htmlFor="theAutoCompleteCustom">Custom:</label>
        <wjInput.AutoComplete id="theAutoCompleteCustom" displayMemberPath="country" itemsSourceFunction={itemsSourceFunction}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
