import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import { CollectionViewNavigator } from '@mescius/wijmo.react.input';
import { RestGroupCollectionView } from './rest-group-collection-view';
import { createElement } from '@mescius/wijmo';
import './app.css';
// field info for PurchaseOrders table
const fields = 'OrderId,StockItem,Color,State,City,Quantity,UnitPrice,Date,IsChillerStock'.split(',');
function App() {
    const [selectedFeature, setSelectedFeature] = useState('paging');
    const [isReadOnly] = useState(true);
    const _isFirstLoad = useRef(true);
    const flexRef = useRef(null);
    const pagerRef = useRef(null);
    const inpCbRef = useRef(null);
    const pagerInitialized = (pager) => {
        pagerRef.current = pager;
    };
    const flexInitialized = (flexgrid) => {
        flexRef.current = flexgrid;
        //create RestGroupCollectionView instance 
        //with settings.current for default server grouping on first load
        const cv = new RestGroupCollectionView('purchaseorders', settings.current);
        flexRef.current.itemsSource = cv;
        if (pagerRef.current) {
            pagerRef.current.cv = cv;
        }
    };
    const settings = useRef({
        fields: fields,
        virtualization: false,
        groupLazyLoading: true,
        groupDescriptions: ['State', 'City'],
        pageSize: 10,
        loading: () => { toggleSpinner(flexRef.current, true); },
        loaded: (s, e) => {
            toggleSpinner(flexRef.current, false);
            if (_isFirstLoad.current) {
                _isFirstLoad.current = false;
                // select first group row 
                setTimeout(() => {
                    flexRef.current.select(0, 0);
                });
            }
        }
    });
    const toggleFeature = (feature) => {
        setSelectedFeature(feature);
        const pageChecker = inpCbRef.current;
        _isFirstLoad.current = true;
        //default server group
        if (feature == "groupServer") {
            settings.current.virtualization = false;
            settings.current.groupLazyLoading = false;
        }
        // enable virtualization
        if (feature == "virtual") {
            settings.current.virtualization = true;
            settings.current.groupLazyLoading = false;
            if (!shouldPagingEnabled(settings.current, pageChecker.checked)) {
                pageChecker.checked = false;
                pagerRef.current.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
                alert("Paging cannot be enabled with Virtualization!");
            }
        }
        //enable group lazy loading
        if (feature == "lazyload") {
            settings.current.virtualization = false;
            settings.current.groupLazyLoading = true;
        }
        // enable paging feature
        if (feature == "paging") {
            if (!shouldPagingEnabled(settings.current, pageChecker.checked)) {
                pageChecker.checked = false;
                alert("Paging cannot be enabled with Virtualization!");
                return;
            }
            pagerRef.current.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
        }
        settings.current.pageSize = pageChecker.checked ? 10 : 0;
        // reset itemsSource    
        const cv = new RestGroupCollectionView('purchaseorders', settings.current);
        flexRef.current.itemsSource = cv;
        pagerRef.current.cv = cv;
    };
    const shouldPagingEnabled = (settings, paging) => {
        if (settings.virtualization && paging) {
            settings.pageSize = 0;
            return false;
        }
        return true;
    };
    return (<div className="container-fluid">
      <div id="feature-options" className="row">
        <div className='col-sm-6'>
          <label htmlFor="lazyload">
            <input id="lazyload" type="radio" name="feature" value="lazyLoadGrouping" defaultChecked onChange={() => toggleFeature('lazyload')}/>{' '}
            Server Side Grouping with group lazy-loading
          </label>
          <br />
          <label htmlFor="groupServer">
            <input id="groupServer" type="radio" name="feature" value="groupOnServer" onChange={() => toggleFeature('groupServer')}/>{' '}
            Server Side Grouping
          </label>
          <br />
          <label htmlFor="virtual">
            <input id="virtual" type="radio" name="feature" value="virtualGrouping" onChange={() => toggleFeature('virtual')}/>{' '}
            Server Side Grouping with virtualization
          </label>
        </div>
        <div className='col-sm-6'>
          Paging
          <label htmlFor='paging'>
            <input ref={inpCbRef} id="paging" type="checkbox" name="paging" value="paging" defaultChecked={true} onChange={(e) => toggleFeature('paging')}/>
          </label>
        </div>
      </div>

      <CollectionViewNavigator byPage={true} initialized={pagerInitialized}/>
      <FlexGrid initialized={flexInitialized} isReadOnly={isReadOnly} autoGenerateColumns={false}>
        <FlexGridFilter defaultFilterType="Condition"/>
        <FlexGridColumn binding="OrderId" header="Order ID"/>
        <FlexGridColumn binding="StockItem" header="Stock Item" width="*" minWidth={200}/>
        <FlexGridColumn binding="Color" header="Color"/>
        <FlexGridColumn binding="Quantity" header="Quantity" dataType="Number" format="n0"/>
        <FlexGridColumn binding="UnitPrice" header="Unit Price" dataType="Number" format="n2"/>
        <FlexGridColumn binding="Date" header="Date" dataType="Date" format="d"/>
        <FlexGridColumn binding="IsChillerStock" header="Is Chiller Stock" dataType="Boolean"/>
      </FlexGrid>
    </div>);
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
