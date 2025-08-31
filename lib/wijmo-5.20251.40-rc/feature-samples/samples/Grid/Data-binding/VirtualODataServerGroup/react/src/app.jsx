import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { createElement } from '@mescius/wijmo';
import * as wjcOData from "@mescius/wijmo.odata";
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import './app.css';
const url = "https://demodata.mescius.io/adventureworks/odata/v1/";
const tableName = "SalesOrderHeaders";
const fields = "AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate".split(',');
function App() {
    const flexRef = useRef(null);
    const [virtualOrderDetails] = useState(new wjcOData.ODataVirtualCollectionView(url, tableName, {
        fields: fields,
        groupOnServer: true,
        groupDescriptions: ['AccountNumber'],
        loading: () => { toggleSpinner(flexRef.current, true); },
        loaded: () => { toggleSpinner(flexRef.current, false); }
    }));
    const flexInitialized = (flexgrid) => {
        flexRef.current = flexgrid;
    };
    return (<main className="container-fluid">
      <div>
        <h4>ODataVirtualCollectionView with server-based grouping</h4>
        <wjGrid.FlexGrid itemsSource={virtualOrderDetails} isReadOnly={true} initialized={flexInitialized}>
          <wjFilter.FlexGridFilter defaultFilterType="Condition"/>
          <wjGrid.FlexGridColumn binding="AccountNumber" header="Account Number" dataType="String" visible={false}/>
          <wjGrid.FlexGridColumn binding="PurchaseOrderNumber" header="Purchase Order Number" dataType="String" width="*" minWidth={200}/>
          <wjGrid.FlexGridColumn binding="SalesOrderNumber" header="Sales Order Number" dataType="String" width="*" minWidth={200}/>
          <wjGrid.FlexGridColumn binding="SubTotal" header="Sub Total" dataType="Number"/>
          <wjGrid.FlexGridColumn binding="TaxAmt" header="Tax Amount" dataType="Number"/>
          <wjGrid.FlexGridColumn binding="Freight" header="Freight" dataType="Number"/>
          <wjGrid.FlexGridColumn binding="TotalDue" header="Total Due" dataType="Number"/>
          <wjGrid.FlexGridColumn binding="ModifiedDate" header="Modified Date" dataType="Date" format="d"/>
        </wjGrid.FlexGrid>
      </div>
    </main>);
}
//show gif loader while data loading
function toggleSpinner(grid, show) {
    let _rect = grid.controlRect;
    let elem = grid.hostElement.querySelector('.spinner');
    if (!elem)
        elem = createElement(`<div class='spinner' style="left:${_rect.left}px;top:${_rect.top}px;width:${_rect.width}px;height:${_rect.height}px;"><img src="resources/Rounded%20blocks.gif"></div>`, grid.hostElement);
    elem.style.display = show ? 'block' : 'none';
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
