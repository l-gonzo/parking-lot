import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { CollectionView, Control, isString } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { ComboBox, InputDate, InputNumber } from '@mescius/wijmo.react.input';
import './app.css';
import { countries, data, products } from './data';
function App() {
    const [detailView, setDetailView] = useState(null);
    const countriesComboRef = useRef(null);
    const theGridMasterRef = useRef(null);
    const initCountriesCombo = useEvent((countriesCombo) => {
        countriesComboRef.current = countriesCombo;
        setDetailView(new CollectionView(data, {
            filter: (item) => {
                return item.country === countriesComboRef.current.text;
            }
        }));
    });
    const onCountriesSelectedIndexChanged = useEvent(() => {
        detailView.refresh();
    });
    const initGridMaster = useEvent((theGridMaster) => {
        theGridMasterRef.current = theGridMaster;
        onSelectionChanged();
    });
    const onSelectionChanged = useEvent(() => {
        if (theGridMasterRef.current) {
            var item = theGridMasterRef.current.collectionView.currentItem;
            var bndCtls = document.querySelectorAll(".bnd-ctl");
            for (var i = 0; i < bndCtls.length; i++) {
                var host = bndCtls[i];
                var prop = host.id.substr(3).toLowerCase();
                var ctl = Control.getControl(host);
                if (isString(item[prop])) {
                    ctl.text = item[prop];
                }
                else {
                    ctl.value = item[prop];
                }
            }
        }
    });
    const setProperty = (prop, sender) => {
        var val = prop === "country" || prop === "product" || prop === "date"
            ? sender.text
            : sender.value;
        var v = theGridMasterRef.current.collectionView;
        v.editItem(v.currentItem);
        v.currentItem[prop] = val;
        v.commitEdit();
    };
    return (<main className="container-fluid">
      <p>
        For example, the ComboBox below is used as a master control.
        Select a country from the combo and the grid below will show
        the items in that country:
      </p>
      <label>Select a country:
        <ComboBox initialized={initCountriesCombo} itemsSource={countries} selectedIndexChanged={onCountriesSelectedIndexChanged}/>
      </label>
      <FlexGrid itemsSource={detailView}/>
      <p>
        In the next example, The FlexGrid is used as the master control.
        Select an item on the grid and see the details in the controls below:
      </p>
      <h3>Master</h3>
      <FlexGrid initialized={initGridMaster} itemsSource={data} selectionMode={'Row'} isReadOnly={true} selectionChanged={onSelectionChanged}/>
      <h3>Detail</h3>
      <table className="tbl-spaced">
        <tbody>
          <tr>
            <td>Country:</td>
            <td>
              <ComboBox itemsSource={countries} className="bnd-ctl" id="theCountry" textChanged={(sender) => setProperty('country', sender)}/>
            </td>
          </tr>
          <tr>
            <td>Product:</td>
            <td>
              <ComboBox itemsSource={products} className="bnd-ctl" id="theProduct" textChanged={(sender) => setProperty('product', sender)}/>
            </td>
          </tr>
          <tr>
            <td>Date:</td>
            <td>
              <InputDate className="bnd-ctl" id="theDate" textChanged={(sender) => setProperty('date', sender)}/>
            </td>
          </tr>
          <tr>
            <td>Sales:</td>
            <td>
              <InputNumber className="bnd-ctl" id="theSales" format="'n2'" step={10} valueChanged={(sender) => setProperty('sales', sender)}/>
            </td>
          </tr>
          <tr>
            <td>Expenses:</td>
            <td>
              <InputNumber className="bnd-ctl" id="theExpenses" format="'n2'" step={10} valueChanged={(sender) => setProperty('expenses', sender)}/>
            </td>
          </tr>
        </tbody>
      </table>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
