import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getCountries, getData } from './data';
const strings = getCountries();
const objects = getData();
function App() {
    const [strVal, setStrVal] = useState();
    const [objVal, setObjVal] = useState();
    const initComboString = useEvent((sender) => {
        setStrVal(sender.selectedValue);
    });
    const initComboObject = useEvent((sender) => {
        setObjVal(sender.selectedValue);
    });
    const formatCurrency = useEvent((number) => {
        return wijmo.Globalize.format(number, 'c0');
    });
    const formatObj = (item) => {
        if (!item) {
            return '';
        }
        return `${item.country} (sales: ${formatCurrency(item.sales)}, expenses ${formatCurrency(item.expenses)})`;
    };
    const onStrValChanged = useEvent((sender) => {
        setStrVal(sender.selectedValue);
    });
    const onObjValChanged = useEvent((sender) => {
        setObjVal(sender.selectedValue);
    });
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theComboString">Strings:</label>
        <wjInput.ComboBox id="theComboString" itemsSource={strings} initialized={initComboString} selectedIndexChanged={onStrValChanged}/>
      </div>
      <p>
        The current value is:
        <b>{strVal}</b>.
      </p>
      <hr />
      <div className="form-group">
        <label htmlFor="theComboObject">Objects:</label>
        <wjInput.ComboBox id="theComboObject" displayMemberPath="country" itemsSource={objects} initialized={initComboObject} selectedIndexChanged={onObjValChanged}/>
      </div>
      <p>
        The current value is:
        <b>
          {formatObj(objVal)}
        </b>
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
