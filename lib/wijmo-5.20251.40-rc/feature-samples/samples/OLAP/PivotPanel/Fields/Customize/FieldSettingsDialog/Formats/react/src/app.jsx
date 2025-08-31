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
        { binding: 'date', header: 'Period', format: '"Q"q' },
        { binding: 'buyer', header: 'Person' },
        { binding: 'type', header: 'Category' },
        { binding: 'amount', header: 'Total', format: 'c0', aggregate: 'Sum' },
        { binding: 'amount', header: 'Average', format: 'c0', aggregate: 'Avg' },
    ],
    itemsSource: getData(1000),
    showRowTotals: 'Subtotals',
    valueFields: ['Total', 'Average'],
    rowFields: ['Year', 'Period'] // by Year and Quarter
});
function App() {
    const fld = useRef(ng.fields.getField('Period'));
    const onTextChanged = (combox) => {
        fld.current.format = combox.selectedValue;
    };
    return (<div className="container-fluid">
      <Olap.PivotGrid itemsSource={ng}/>
      <p>
        Customize the "Period" field by changing its format:
      </p>
      <wjInput.ComboBox itemsSource={[
            { name: 'Quarter ("Q"q)', value: '"Q"q' },
            { name: 'Fiscal Quarter ("FQ"u)', value: '"FQ"u' },
            { name: 'Long Month (MMMM)', value: 'MMMM' },
            { name: 'Short Month (MMM)', value: 'MMM' },
            { name: 'Month Number (M )', value: 'M ' },
        ]} displayMemberPath="name" selectedValuePath="value" textChanged={onTextChanged}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
