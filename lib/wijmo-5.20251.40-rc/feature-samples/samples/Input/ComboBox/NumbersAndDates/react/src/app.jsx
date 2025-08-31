import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { Globalize } from '@mescius/wijmo';
import { ComboBox } from '@mescius/wijmo.react.input';
import './app.css';
const numbers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];
const dates = [new Date(2019, 0, 1), new Date(2019, 1, 12), new Date(2019, 1, 22), new Date(2019, 4, 13), new Date(2019, 4, 24), new Date(2019, 8, 19)];
function App() {
    const [number, setNumber] = useState(numbers[0]);
    const [date, setDate] = useState(dates[0]);
    return (<main className="container-fluid">
      <p>
        You can use ComboBoxes to select from lists of numbers:
      </p>
      <div className="form-group">
        <label>
          Select a number:
          <ComboBox itemsSource={numbers} selectedIndexChanged={(sender) => {
            setNumber(sender.selectedItem);
        }}>
          </ComboBox>
        </label>
      </div>
      <p>
        You have selected this number: <b>{number}</b>.
      </p>
      <hr />
      <p>
        You can use ComboBoxes to select from lists of dates.
        In this case, we use the <b>formatItem</b> event to format the date objects
        using Wijmo's <b>Globalize</b> class:
      </p>
      <div className="form-group">
        <label>
          Select a date:
          <ComboBox itemsSource={dates} formatItem={(sender, e) => {
            e.item.textContent = Globalize.format(e.data, 'd');
        }} selectedIndexChanged={(sender) => {
            setDate(sender.selectedItem);
        }}>
          </ComboBox>
        </label>
      </div>
      <p>
        You have selected this date: <b>{Globalize.format(date, 'd')}</b>.
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
