import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn, FlexGridCellTemplate } from '@mescius/wijmo.react.grid';
import { FlexGridDetail } from '@mescius/wijmo.react.grid.detail';
import * as wjOdata from '@mescius/wijmo.odata';
import './app.css';
function App() {
    const catToProductMap = useRef(new Map());
    const rowDetailRef = useRef(null);
    const rowDetailControlRef = useRef(null);
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    useEffect(() => {
        const url = 'https://services.odata.org/Northwind/Northwind.svc';
        setCategories(new wjOdata.ODataCollectionView(url, 'Categories', {
            fields: ['CategoryID', 'CategoryName', 'Description']
        }));
        setProducts(new wjOdata.ODataCollectionView(url, 'Categories', {
            fields: ['CategoryID', 'CategoryName', 'Description']
        }));
    }, []);
    const initialized = () => {
        var _a;
        rowDetailControlRef.current = (_a = rowDetailRef.current) === null || _a === void 0 ? void 0 : _a.control;
    };
    const getProducts = (categoryID) => {
        let categoryProducts = catToProductMap.current.get(categoryID);
        if (!categoryProducts) {
            categoryProducts = products.items.filter((product) => product.CategoryID === categoryID);
            if (categoryProducts) {
                catToProductMap.current.set(categoryID, categoryProducts);
            }
        }
        return categoryProducts;
    };
    const rowHasDetailFn = useEvent((row) => !(row.dataItem.CategoryID % 2));
    const isDetailAvailable = (row) => {
        var _a;
        return (_a = rowDetailControlRef.current) === null || _a === void 0 ? void 0 : _a.isDetailAvailable(row);
    };
    const isDetailVisible = (row) => {
        var _a;
        return (_a = rowDetailControlRef.current) === null || _a === void 0 ? void 0 : _a.isDetailVisible(row);
    };
    const hideDetail = (row) => {
        var _a;
        return (_a = rowDetailControlRef.current) === null || _a === void 0 ? void 0 : _a.hideDetail(row);
    };
    const showDetail = (row) => {
        var _a;
        return (_a = rowDetailControlRef.current) === null || _a === void 0 ? void 0 : _a.showDetail(row, true);
    };
    return (<main className="container-fluid">
      <h3>Using custom elements to show or hide details</h3>
      <p>
        This grid shows product categories on each row with custom show/hide elements. Expanding
        the rows shows an HTML element with information about
        the products in that category:
      </p>
      <FlexGrid id="customDetail" itemsSource={categories} isReadOnly headersVisibility="Column" selectionMode="Row" initialized={initialized}>
        <FlexGridDetail ref={rowDetailRef} isAnimated rowHasDetail={rowHasDetailFn} detailVisibilityMode="Code" template={(ctx) => (<React.Fragment>
              ID: <b>{ctx.item.CategoryID}</b><br />
              Name: <b>{ctx.item.CategoryName}</b><br />
              Description: <b>{ctx.item.Description}</b><br />
              <button className="btn btn-default btn-xs" onClick={(ctx) => hideDetail(ctx.row)}>Hide Detail</button>
            </React.Fragment>)}/>
        <FlexGridColumn header="Category Name" binding="CategoryName" isReadOnly width="*">
          <FlexGridCellTemplate cellType="Cell" template={(ctx) => (<React.Fragment>
                {!isDetailAvailable(ctx.row)
                ? <span className="glyphicon"/>
                : null}
                {isDetailAvailable(ctx.row) && isDetailVisible(ctx.row)
                ? <span className="glyphicon glyphicon-chevron-up" onClick={() => hideDetail(ctx.row)}/>
                : null}
                {isDetailAvailable(ctx.row) && !isDetailVisible(ctx.row)
                ? <span className="glyphicon glyphicon-chevron-down" onClick={() => showDetail(ctx.row)}/>
                : null}
                {ctx.item.CategoryName} (ID: {ctx.item.CategoryID})
              </React.Fragment>)}/>
        </FlexGridColumn>
        <FlexGridColumn header="Description" binding="Description" width="2*"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
