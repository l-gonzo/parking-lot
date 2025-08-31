import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjcCore from '@mescius/wijmo';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new wjcOlap.PivotEngine({
    itemsSource: getData(100),
    rowFields: ['Country', 'Product'],
    valueFields: ['Sales', 'Expenses']
});
function App() {
    const pivotGridRef = useRef(null);
    const sortSalesRef = useRef(null);
    const sortExpensesRef = useRef(null);
    const sortOptions = ['Ascending', 'Descending'];
    const sortOptions2 = ['None', 'Ascending', 'Descending'];
    const initializePivotGrid = useEvent((pivotGrid) => {
        pivotGridRef.current = pivotGrid;
    });
    const initializeSortSales = useEvent((combo) => {
        sortSalesRef.current = combo;
    });
    const initializeSortExpenses = useEvent((combo) => {
        sortExpensesRef.current = combo;
    });
    const onCountrySelectedIndexChanged = useEvent((combo) => {
        ng.fields.getField('Country').descending = combo.selectedIndex == 1;
    });
    const onProductSelectedIndexChanged = useEvent((combo) => {
        ng.fields.getField('Product').descending = combo.selectedIndex == 1;
    });
    const onSubtotalsClick = (e) => {
        ng.showRowTotals = e.target.checked ? wjcOlap.ShowTotals.Subtotals : wjcOlap.ShowTotals.GrandTotals;
    };
    const updateMeasureSort = () => {
        let sd = ng.pivotView.sortDescriptions;
        sd.clear();
        addMeasureSort('Sales', sortSalesRef.current.text);
        addMeasureSort('Expenses', sortExpensesRef.current.text);
    };
    const addMeasureSort = (fieldName, sortDirection) => {
        if (sortDirection != 'None') {
            let sd = ng.pivotView.sortDescriptions, cols = pivotGridRef.current.columns;
            for (let c = 0; c < cols.length; c++) {
                let binding = cols[c].binding;
                if (binding.indexOf(fieldName) == 0) {
                    sd.push(new wjcCore.SortDescription(binding, sortDirection == 'Ascending'));
                }
            }
        }
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-4 panel">
          <h4 className="sample-h4">
            Sort Dimension fields
          </h4>
          <label>
            Country: <wjInput.ComboBox itemsSource={sortOptions} selectedIndexChanged={onCountrySelectedIndexChanged}/>
          </label>
          <label>
            Product: <wjInput.ComboBox itemsSource={sortOptions} selectedIndexChanged={onProductSelectedIndexChanged}/>
          </label>
          <h4 className="sample-h4">
            Sort Measure fields
          </h4>
          <label>
            Sales: <wjInput.ComboBox itemsSource={sortOptions2} initialized={initializeSortSales} selectedIndexChanged={updateMeasureSort}/>
          </label>
          <label>
            Expenses: <wjInput.ComboBox itemsSource={sortOptions2} initialized={initializeSortExpenses} selectedIndexChanged={updateMeasureSort}/>
          </label>
          <label>
            Subtotals: <input id="subtotals" type="checkbox" onClick={onSubtotalsClick}/>
          </label>
        </div>
        <div className="col-sm-8">
          <Olap.PivotGrid itemsSource={ng} initialized={initializePivotGrid}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
