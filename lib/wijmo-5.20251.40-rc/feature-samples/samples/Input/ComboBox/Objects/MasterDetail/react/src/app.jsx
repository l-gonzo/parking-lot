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
    const [item, setItem] = useState();
    const initCombo = useEvent((sender) => {
        setItem(sender.selectedItem);
    });
    const formatCurrency = useEvent((number) => {
        return wijmo.Globalize.format(number, 'c0');
    });
    const formatNumber = useEvent((number) => {
        return wijmo.Globalize.format(number, 'n');
    });
    const onSelectedIndexChanged = useEvent((sender) => {
        setItem(sender.selectedItem);
    });
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theCombo">Select an item:</label>
        <wjInput.ComboBox id="theCombo" displayMemberPath="country" itemsSource={data} initialized={initCombo} selectedIndexChanged={onSelectedIndexChanged}/>
      </div>
      {item ? (<div>
          <div>Country: <b>{item.country}</b></div>
          <div>GDP (M$/yr): <b>{formatCurrency(item.gdpm)}</b></div>
          <div>Population (thousands): <b>{formatNumber(item.popk)}</b></div>
          <div>GRP/Capita: <b>{formatCurrency(item.gdpcap)}</b></div>
          <div>Rank: <b>{item.id}</b></div>
        </div>) : null}
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
