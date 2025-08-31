import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as odata from '@mescius/wijmo.odata';
import { data } from './data';
const view = new wijmo.CollectionView(data, { pageSize: 6 });
const odataView = new odata.ODataCollectionView('https://services.odata.org/Northwind/Northwind.svc', 'Customers', {
    pageSize: 6,
    pageOnServer: true,
    sortOnServer: true
});
function App() {
    const [odIndex, setOdIndex] = useState(odataView.pageIndex + 1);
    const [viewIndex, setViewIndex] = useState(view.pageIndex + 1);
    const [viewCount, setViewCount] = useState(view.pageCount);
    const [odCount, setOdCount] = useState(odataView.pageCount);
    useEffect(() => {
        odataView.loaded.addHandler((e) => {
            setOdCount(odataView.pageCount);
        });
    }, []);
    const updateViewPager = (target) => {
        let btn = wijmo.closest(target, 'button'), id = btn ? btn.id : '';
        switch (id) {
            case 'btnFirst':
                view.moveToFirstPage();
                break;
            case 'btnPrev':
                view.moveToPreviousPage();
                break;
            case 'btnNext':
                view.moveToNextPage();
                break;
            case 'btnLast':
                view.moveToLastPage();
                break;
        }
        setViewIndex(view.pageIndex + 1);
        setViewCount(view.pageCount);
    };
    const updateOdataViewPager = (target) => {
        let btn = wijmo.closest(target, 'button'), id = btn ? btn.id : '';
        switch (id) {
            case 'btnFirstOd':
                odataView.moveToFirstPage();
                break;
            case 'btnPrevOd':
                odataView.moveToPreviousPage();
                break;
            case 'btnNextOd':
                odataView.moveToNextPage();
                break;
            case 'btnLastOd':
                odataView.moveToLastPage();
                break;
        }
        setOdIndex(odataView.pageIndex + 1);
        setOdCount(odataView.pageCount);
    };
    return (<div className="container-fluid">
      <h4>
        Client-Side Paging:
      </h4>
      <wjGrid.FlexGrid itemsSource={view} alternatingRowStep={0} headersVisibility="Column"/>
      <div onClick={e => updateViewPager(e.target)}>
        <button id="btnFirst" className="btn"><span className="wj-glyph-step-backward"></span></button>
        <button id="btnPrev" className="btn"><span className="wj-glyph-left"></span></button>
        &nbsp;&nbsp;&nbsp;Page {viewIndex} of {viewCount}&nbsp;&nbsp;&nbsp;
        <button id="btnNext" className="btn"><span className="wj-glyph-right"></span></button>
        <button id="btnLast" className="btn"><span className="wj-glyph-step-forward"></span></button>
      </div>
      <br />
      <h4>
        Server-Side Paging:
      </h4>
      <wjGrid.FlexGrid itemsSource={odataView} alternatingRowStep={0} headersVisibility="Column" isReadOnly={true}/>
      <div onClick={e => updateOdataViewPager(e.target)}>
        <button id="btnFirstOd" className="btn"><span className="wj-glyph-step-backward"></span></button>
        <button id="btnPrevOd" className="btn"><span className="wj-glyph-left"></span></button>
        &nbsp;&nbsp;&nbsp;Page {odIndex} of {odCount}&nbsp;&nbsp;&nbsp;
        <button id="btnNextOd" className="btn"><span className="wj-glyph-right"></span></button>
        <button id="btnLastOd" className="btn"><span className="wj-glyph-step-forward"></span></button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
