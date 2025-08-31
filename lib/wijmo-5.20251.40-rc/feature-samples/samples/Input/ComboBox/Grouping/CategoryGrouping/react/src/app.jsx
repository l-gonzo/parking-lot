import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { options } from './data';
function App() {
    const formatItem = useEvent((sender, args) => {
        let dataItem = args.data;
        if (dataItem.category) {
            args.item.classList.add('category');
            args.item.classList.add('wj-state-disabled');
        }
    });
    return (<main className="container-fluid">
      <wjInput.ComboBox itemsSource={options} displayMemberPath="header" selectedIndex={1} formatItem={formatItem}/>
      <p>
        The same technique applies to the <b>AutoComplete</b> control:
      </p>
      <wjInput.AutoComplete itemsSource={options} displayMemberPath="header" selectedIndex={1} formatItem={formatItem}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
