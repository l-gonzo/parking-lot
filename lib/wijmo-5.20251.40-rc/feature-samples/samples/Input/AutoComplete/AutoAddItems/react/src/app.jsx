import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
const countries = new wijmo.ObservableArray(['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece']);
function App() {
    const lostFocus = useEvent((sender) => {
        let item = sender.text;
        if (item && countries.indexOf(item) < 0) {
            countries.push(item);
        }
    });
    return (<main className="container-fluid">
      <h3>ComboBox</h3>
      <p>Type an item that is not on the list and move the focus to another control to add an item.</p>
      <wjInput.ComboBox itemsSource={countries} isEditable={true} lostFocus={lostFocus}/>
      <h3>AutoComplete</h3>
      <p>Type an item that is not on the list and move the focus to another control to add an item.</p>
      <wjInput.AutoComplete itemsSource={countries} lostFocus={lostFocus}/>
      <h3>Options</h3>
      <p>Here is the option list (it is updated as items are added to the list):</p>
      <wjInput.ListBox itemsSource={countries}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
