import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { FlexGridDetail } from '@mescius/wijmo.react.grid.detail';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjOdata from '@mescius/wijmo.odata';
import './app.css';
function App() {
    const catToProductMap = useRef(new Map());
    const [state, setState] = useState({
        categories: [],
        products: [],
        detailVisibilityMode: 'ExpandSingle',
        maxHeight: 0,
        isAnimated: true,
        keyActionEnter: 'None',
        evenRowHasDetail: false,
    });
    useEffect(() => {
        const url = 'https://services.odata.org/Northwind/Northwind.svc';
        setState(Object.assign(Object.assign({}, state), { categories: new wjOdata.ODataCollectionView(url, 'Categories', {
                fields: ['CategoryID', 'CategoryName', 'Description']
            }), products: new wjOdata.ODataCollectionView(url, 'Products') }));
    }, []);
    const getProducts = (categoryID) => {
        let categoryProducts = catToProductMap.current.get(categoryID);
        if (!categoryProducts) {
            categoryProducts = state.products.items.filter((product) => product.CategoryID === categoryID);
            if (categoryProducts) {
                catToProductMap.current.set(categoryID, categoryProducts);
            }
        }
        return categoryProducts;
    };
    const rowHasDetailFn = useEvent((row) => !(row.dataItem.CategoryID % 2));
    const clickHandlerFactory = (prop) => {
        return (s, e) => {
            if (s.selectedIndex > -1) {
                setState((prevState) => (Object.assign(Object.assign({}, prevState), { [prop]: s.selectedValue })));
            }
        };
    };
    return (<main className="container-fluid">
      <h3>HTML in Row Details</h3>
      <p>
        This grid shows product categories on each row. Expanding
        the rows shows an HTML element with information about
        the products in that category:
      </p>
      <FlexGrid itemsSource={state.categories} isReadOnly>
        <FlexGridColumn header="Category Name" binding="CategoryName" width="*"/>
        <FlexGridColumn header="Description" binding="Description" width="2*"/>
        <FlexGridDetail isAnimated template={(ctx) => {
            var _a, _b;
            return (<React.Fragment>
            ID: <b>{ctx.item.CategoryID}</b><br />
            Name: <b>{ctx.item.CategoryName}</b><br />
            Description: <b>{ctx.item.Description}</b><br />
            Products: <b>{(_a = getProducts(ctx.item.CategoryID)) === null || _a === void 0 ? void 0 : _a.length} items</b><br />
            <ol>
              {(_b = getProducts(ctx.item.CategoryID)) === null || _b === void 0 ? void 0 : _b.map(p => <li key={p.ProductID}>{p.ProductName}</li>)}
            </ol>
          </React.Fragment>);
        }}/>
      </FlexGrid>
      <h3>Grids in Row Details</h3>
      <p>
        You can add anything you want to the detail rows,
        including other grids. This example shows the same
        categories, but the detail row uses another grid
        to show the products:
      </p>
      <FlexGrid itemsSource={state.categories} isReadOnly autoGenerateColumns={false}>
        <FlexGridColumn header="Category Name" binding="CategoryName" width="*"/>
        <FlexGridColumn header="Description" binding="Description" width="2*"/>
        <FlexGridDetail detailVisibilityMode={state.detailVisibilityMode} maxHeight={state.maxHeight} isAnimated={state.isAnimated} keyActionEnter={state.keyActionEnter} rowHasDetail={state.evenRowHasDetail ? rowHasDetailFn : null} template={(ctx) => (<FlexGrid itemsSource={getProducts(ctx.item.CategoryID)} isReadOnly>
              <FlexGridColumn header="ID" binding="ProductID"/>
              <FlexGridColumn header="Name" binding="ProductName"/>
              <FlexGridColumn header="Qty/Unit" binding="QuantityPerUnit"/>
              <FlexGridColumn header="Unit Price" binding="UnitPrice"/>
              <FlexGridColumn header="Discontinued" binding="Discontinued"/>
            </FlexGrid>)}/>
      </FlexGrid>
      <div className="grid-options">
        <wjInput.Menu header="detailVisibilityMode" value={state.detailVisibilityMode} itemClicked={clickHandlerFactory('detailVisibilityMode')}>
          <wjInput.MenuItem value="Code">Code</wjInput.MenuItem>
          <wjInput.MenuItem value="Selection">Selection</wjInput.MenuItem>
          <wjInput.MenuItem value="ExpandSingle">ExpandSingle</wjInput.MenuItem>
          <wjInput.MenuItem value="ExpandMulti">ExpandMulti</wjInput.MenuItem>
        </wjInput.Menu>
        <wjInput.Menu header="maxHeight" value={state.maxHeight} itemClicked={clickHandlerFactory('maxHeight')}>
          <wjInput.MenuItem value={0}>null</wjInput.MenuItem>
          <wjInput.MenuItem value={100}>100</wjInput.MenuItem>
          <wjInput.MenuItem value={200}>200</wjInput.MenuItem>
          <wjInput.MenuItem value={300}>300</wjInput.MenuItem>
          <wjInput.MenuItem value={400}>400</wjInput.MenuItem>
          <wjInput.MenuItem value={500}>500</wjInput.MenuItem>
        </wjInput.Menu>
        <wjInput.Menu header="isAnimated" value={state.isAnimated} itemClicked={clickHandlerFactory('isAnimated')}>
          <wjInput.MenuItem value={true}>True</wjInput.MenuItem>
          <wjInput.MenuItem value={false}>False</wjInput.MenuItem>
        </wjInput.Menu>
        <wjInput.Menu header="keyActionEnter" value={state.keyActionEnter} itemClicked={clickHandlerFactory('keyActionEnter')}>
          <wjInput.MenuItem value="None">None</wjInput.MenuItem>
          <wjInput.MenuItem value="ToggleDetail">ToggleDetail</wjInput.MenuItem>
        </wjInput.Menu>
        <wjInput.Menu header="rowDetails" value={state.evenRowHasDetail} itemClicked={clickHandlerFactory('evenRowHasDetail')}>
          <wjInput.MenuItem value={false}>All</wjInput.MenuItem>
          <wjInput.MenuItem value={true}>Even rows only</wjInput.MenuItem>
        </wjInput.Menu>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
