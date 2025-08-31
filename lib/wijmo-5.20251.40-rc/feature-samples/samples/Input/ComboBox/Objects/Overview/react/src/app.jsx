import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [text, setText] = useState(null);
    const [index, setIndex] = useState(null);
    const [value, setValue] = useState(null);
    const initCombo = useEvent((sender) => {
        setText(sender.text);
        setIndex(sender.selectedIndex);
        setValue(sender.selectedValue);
    });
    const formatCurrency = (number) => {
        return wijmo.Globalize.format(number, 'c');
    };
    const onSelectedIndexChanged = useEvent((sender) => {
        setText(sender.text);
        setIndex(sender.selectedIndex);
        setValue(sender.selectedValue);
    });
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theCombo">Select an item:</label>
        <wjInput.ComboBox id="theCombo" displayMemberPath="country" selectedValuePath="sales" itemsSource={data} initialized={initCombo} selectedIndexChanged={onSelectedIndexChanged}>
        </wjInput.ComboBox>
      </div>
      <p>
        The current text is: <b>{text}</b>.
      </p>
      <p>
        The selectedIndex is: <b>{index}</b>.
      </p>
      <p>
        The selectedValue is: <b>{formatCurrency(value)}</b>.
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
