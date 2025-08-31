import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new wjcOlap.PivotEngine({
    autoGenerateFields: false,
    fields: [
        { binding: 'date', header: 'Year', format: 'yyyy' },
        { binding: 'date', header: 'Period', format: 'MMM' },
        { binding: 'buyer', header: 'Person' },
        { binding: 'type', header: 'Category' },
        { binding: 'amount', header: 'Amount', format: 'c0', aggregate: 'Sum' },
        { binding: 'amount', header: 'Show As', format: 'c0', aggregate: 'Sum' },
    ],
    itemsSource: getData(1000),
    showRowTotals: 'Subtotals',
    valueFields: ['Amount', 'Show As'],
    rowFields: ['Year', 'Period'] // by Year and Quarter
});
function App() {
    const fld = useRef(ng.fields.getField('Show As'));
    const onTextChanged = (combox) => {
        fld.current.showAs = wjcOlap.ShowAs[combox.text];
        fld.current.format = combox.text.indexOf('Pct') > -1 ? 'p0' : 'c0';
    };
    const onPeriodInColumns = (e) => {
        let list = e.target.checked ? ng.columnFields : ng.rowFields;
        list.push('Period');
    };
    return (<div className="container-fluid">
      <Olap.PivotGrid itemsSource={ng}/>
      <p>
        Change the value of the field's <b>showAs</b> property:
      </p>
      <wjInput.ComboBox itemsSource={['NoCalculation', 'DiffRow', 'DiffRowPct', 'DiffCol', 'DiffColPct', 'PctGrand', 'PctRow', 'PctCol', 'RunTot', 'RunTotPct']} textChanged={onTextChanged}/>
      <p>
        <label>
          Show Period in columns
          <input id="periodInColumns" type="checkbox" onClick={onPeriodInColumns}/>
        </label>
      </p>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
