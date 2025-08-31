import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data, countries } from './data';
function App() {
    const [id, setId] = useState(0);
    const [country, setCountry] = useState('');
    const [sales, setSales] = useState(0);
    const [expenses, setExpenses] = useState(0);
    const popupRef = useRef(null);
    const initPopup = useEvent((sender) => {
        popupRef.current = sender;
    });
    const initGrid = useEvent((flexGrid) => {
        flexGrid.hostElement.addEventListener('click', (e) => {
            const ht = flexGrid.hitTest(e);
            if (ht.panel === flexGrid.rowHeaders) {
                const item = flexGrid.rows[ht.row].dataItem;
                setId(item.id);
                setCountry(item.country);
                setSales(item.sales);
                setExpenses(item.expenses);
                if (popupRef.current) {
                    popupRef.current.show(true, (sender) => {
                        if (sender.dialogResult === 'wj-hide-ok') {
                            const collectionView = flexGrid.collectionView;
                            collectionView.editItem(item);
                            setCountry((prevCountry) => {
                                item.country = prevCountry;
                                return prevCountry;
                            });
                            setSales((prevSales) => {
                                item.sales = prevSales;
                                return prevSales;
                            });
                            setExpenses((prevExpenses) => {
                                item.expenses = prevExpenses;
                                return prevExpenses;
                            });
                            collectionView.commitEdit();
                        }
                        flexGrid.focus();
                    });
                }
            }
        });
    });
    const formatItem = useEvent((sender, e) => {
        if (e.panel === sender.rowHeaders && e.col === 0) {
            e.cell.innerHTML = '<span class="wj-glyph-pencil"></span>';
        }
    });
    const changeCountry = useEvent((sender) => {
        setCountry(sender.selectedValue);
    });
    const changeSales = useEvent((sender) => {
        if (sender.value) {
            setSales(sender.value);
        }
    });
    const changeExpenses = useEvent((sender) => {
        if (sender.value) {
            setExpenses(sender.value);
        }
    });
    return (<main className="container-fluid">
      <wjGrid.FlexGrid isReadOnly={true} selectionMode="Row" formatItem={formatItem} itemsSource={data} initialized={initGrid}>
        <wjGrid.FlexGridColumn binding="id" header="ID" width={50}/>
        <wjGrid.FlexGridColumn binding="country" header="Country" isRequired={true} dataMap={countries}/>
        <wjGrid.FlexGridColumn binding="sales" header="Sales" format="n2"/>
        <wjGrid.FlexGridColumn binding="expenses" header="Expenses" format="n2"/>
      </wjGrid.FlexGrid>
      <wjInput.Popup initialized={initPopup} className="modal-content">
        <div className="modal-header">
          <button type="button" className="close wj-hide">&times;</button>
          <h4 className="modal-title">Edit Item {id}</h4>
        </div>
        <div className="modal-body">
          <div className="wj-labeled-input">
            <wjInput.ComboBox itemsSource={countries} selectedValue={country} selectedIndexChanged={changeCountry}/>
            <label htmlFor="country">Country</label>
          </div>
          <div className="wj-labeled-input">
            <wjInput.InputNumber format="n2" min={0} step={100} value={sales} valueChanged={changeSales}/>
            <label htmlFor="sales">Sales</label>
          </div>
          <div className="wj-labeled-input">
            <wjInput.InputNumber format="n2" min={0} step={100} value={expenses} valueChanged={changeExpenses}/>
            <label htmlFor="expenses">Expenses</label>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-primary wj-hide-ok">OK</button>
            <button type="button" className="btn btn-default wj-hide">Cancel</button>
          </div>
        </div>
      </wjInput.Popup>
    </main>);
}
;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
