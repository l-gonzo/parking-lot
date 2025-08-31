import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { createElement } from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import { CollectionViewNavigator } from '@mescius/wijmo.react.input';
import { ODataCollectionView } from '@mescius/wijmo.odata';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import './app.css';
const url = "https://demodata.mescius.io/adventureworks/odata/v1/";
const tableName = "SalesOrderHeaders";
const fields = "AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate".split(',');
function App() {
    const [selectedFeature, setSelectedFeature] = useState('lazyload');
    const flexRef = useRef(null);
    const inpCbRef = useRef(null);
    const pagerRef = useRef(null);
    const cvSettings = useRef({
        fields: fields,
        sortOnServer: true,
        filterOnServer: true,
        groupOnServer: true,
        groupLazyLoading: true,
        groupDescriptions: ['AccountNumber'],
        pageSize: 10,
        loading: () => { toggleSpinner(flexRef.current, true); },
        loaded: () => { toggleSpinner(flexRef.current, false); }
    });
    const pagerInitialized = (pager) => {
        pagerRef.current = pager;
    };
    const flexInitialized = useEvent((flexgrid) => {
        flexRef.current = flexgrid;
        //create ODataCollectionView instance 
        const cv = new ODataCollectionView(url, tableName, cvSettings.current);
        flexRef.current.itemsSource = cv;
        pagerRef.current.cv = cv;
    });
    const toggleFeature = (feature) => {
        setSelectedFeature(feature);
        const pageChecker = inpCbRef.current;
        //default server group
        if (feature == "groupServer") {
            cvSettings.current.groupLazyLoading = false;
        }
        //enable group lazy loading
        if (feature == "lazyload") {
            cvSettings.current.groupLazyLoading = true;
        }
        if (feature == "paging") {
            cvSettings.current.pageSize = pageChecker.checked ? 10 : 0;
            pagerRef.current.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
        }
        // reset itemsSource    
        const cv = new ODataCollectionView(url, tableName, cvSettings.current);
        flexRef.current.itemsSource = cv;
        pagerRef.current.cv = cv;
    };
    return (<main className="container-fluid">
      <div id="feature-options" className='row'>
        <div className='col-sm-6'>
          <label htmlFor="lazyload">
            <input id="lazyload" type="radio" name="feature" value="lazyLoadGrouping" defaultChecked={true} onChange={() => toggleFeature('lazyload')}/>{' '}
            Lazy-load grouping
          </label>
          <br />
          <label htmlFor="groupServer">
            <input id="groupServer" type="radio" name="feature" value="groupOnServer" onChange={() => toggleFeature('groupServer')}/>{' '}
            Server-based group
          </label>
        </div>
        <div className='col-sm-6'>
          
          <label htmlFor='paging'>
            Paging
            <input ref={inpCbRef} id="paging" type="checkbox" name="paging" value="paging" defaultChecked={true} onChange={(e) => toggleFeature('paging')}/>
          </label>
        </div>
      </div>
      <CollectionViewNavigator byPage={true} initialized={pagerInitialized}/>
      <wjGrid.FlexGrid isReadOnly={true} initialized={flexInitialized}>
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
