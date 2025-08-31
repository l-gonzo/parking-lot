import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { DataMap } from '@mescius/wijmo.grid';
import { InputDate, InputTime, ComboBox, AutoComplete, InputColor, InputNumber, InputMask, MultiSelect } from '@mescius/wijmo.input';
import './app.css';
import { data, countries, products, names } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid showMarquee={true} alternatingRowStep={0} selectionMode="MultiRange" itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" width={80} isReadOnly={true}/>
        <FlexGridColumn binding="date" header="Date" format="d" editor={new InputDate(document.createElement('div'))}/>
        <FlexGridColumn binding="time" header="Time" format="t" editor={new InputTime(document.createElement('div'), {
            format: 't',
            step: 30
        })}/>
        <FlexGridColumn binding="country" header="Country" editor={new ComboBox(document.createElement('div'), {
            itemsSource: countries
        })}/>
        <FlexGridColumn binding="productId" header="Product" dataMap={new DataMap(products, 'id', 'name')} editor={new AutoComplete(document.createElement('div'), {
            itemsSource: products,
            selectedValuePath: 'id',
            displayMemberPath: 'name'
        })}/>
        <FlexGridColumn binding="name" header="Names" width={250} editor={new MultiSelect(document.createElement('div'), {
            itemsSource: names,
            showSelectAllCheckbox: true
        })}/>
        <FlexGridColumn binding="phone" header="Phone" editor={new InputMask(document.createElement('div'), {
            mask: '(000) 000-0000'
        })}/>
        <FlexGridColumn binding="color" header="Color" cellTemplate='<span class="colorbox" style="background:${text};"></span> ${text}' editor={new InputColor(document.createElement('div'))}/>
        <FlexGridColumn binding="amount" header="Amount" format="n2" editor={new InputNumber(document.createElement('div'), {
            format: 'n2',
            step: 10,
            min: 0,
            max: 10000
        })}/>
        <FlexGridColumn binding="premium" header="Premium" cssClass="switch"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
