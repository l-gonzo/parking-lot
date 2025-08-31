import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { Popup, ComboBox, InputNumber } from '@mescius/wijmo.react.input';
import './app.css';
import { countries, data } from './data';
function App() {
    const [editItem, setEditItem] = useState(null);
    const cboCountryRef = useRef(null);
    const numberSalesRef = useRef(null);
    const numberExpensesRef = useRef(null);
    const popupRef = useRef(null);
    const initializeGrid = useEvent((flex) => {
        // add 'edit button' to row header cells
        flex.formatItem.addHandler((s, e) => {
            if (e.panel == s.rowHeaders && e.col == 0) {
                e.cell.innerHTML = '<span class="wj-glyph-pencil"></span>';
            }
        });
        // handle button clicks
        flex.addEventListener(flex.hostElement, 'click', (e) => {
            let ht = flex.hitTest(e);
            if (ht.panel == flex.rowHeaders) {
                // prepare form
                let editItem = flex.rows[ht.row].dataItem;
                cboCountryRef.current.selectedItem = editItem.country;
                numberSalesRef.current.value = editItem.sales;
                numberExpensesRef.current.value = editItem.expenses;
                setEditItem(editItem);
                // show the form
                popupRef.current.show(true, (s) => {
                    if (s.dialogResult == 'wj-hide-ok') {
                        // commit changes if the user pressed the OK button
                        (flex.collectionView).editItem(editItem);
                        editItem.country = cboCountryRef.current.selectedValue;
                        editItem.sales = numberSalesRef.current.value;
                        editItem.expenses = numberExpensesRef.current.value;
                        (flex.collectionView).commitEdit();
                    }
                    // return focus to the grid
                    flex.focus();
                    setEditItem(null);
                });
            }
        });
    });
    const initializePopup = useEvent((ctl) => {
        popupRef.current = ctl;
    });
    const initializeExpense = useEvent((ctl) => {
        numberExpensesRef.current = ctl;
    });
    const initializeSales = useEvent((ctl) => {
        numberSalesRef.current = ctl;
    });
    const initializeCountry = useEvent((ctl) => {
        cboCountryRef.current = ctl;
    });
    return (<main className="container-fluid">
      <FlexGrid isReadOnly={true} selectionMode="Row" initialized={initializeGrid} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" width={50} isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country" isRequired={true} dataMap={countries}/>
        <FlexGridColumn binding="sales" header="Sales" format="n2"/>
        <FlexGridColumn binding="expenses" header="Expenses" format="n2"/>
      </FlexGrid>
      <Popup className="modal-content" initialized={initializePopup}>
        <div className="modal-header">
          <button tabIndex={-1} className="close wj-hide">
            &times;
          </button>
          <h4 className="modal-title">Edit Item {editItem != null ? editItem.id : ''}</h4>
        </div>
        <div className="modal-body">
          <div className="wj-labeled-input">
            <ComboBox initialized={initializeCountry} id="country" itemsSource={countries}/>
            <label>Country</label>
          </div>
        </div>
        <div className="wj-labeled-input">
          <InputNumber initialized={initializeSales} id="sales" format="n2" min={0} step={100}/>
          <label>Sales</label>
        </div>
        <div className="wj-labeled-input">
          <InputNumber initialized={initializeExpense} id="expenses" format="'n2'" min={0} step={100}/>
          <label>Expenses</label>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary wj-hide-ok">OK</button>
          <button className="btn btn-default wj-hide">Cancel</button>
        </div>
      </Popup>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
