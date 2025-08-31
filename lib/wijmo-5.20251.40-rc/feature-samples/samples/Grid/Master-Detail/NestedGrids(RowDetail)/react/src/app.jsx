import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as wjOdata from '@mescius/wijmo.odata';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { FlexGridDetail } from '@mescius/wijmo.react.grid.detail';
import './app.css';
const url = 'https://services.odata.org/Northwind/Northwind.svc';
function App() {
    const catToProductMapRef = useRef(new Map());
    const [categories, setCategories] = useState(new wjOdata.ODataCollectionView(url, 'Categories', {
        fields: ['CategoryID', 'CategoryName', 'Description']
    }));
    const [products, setProducts] = useState(new wjOdata.ODataCollectionView(url, 'Products'));
    const getProducts = (categoryID) => {
        let categoryProducts = catToProductMapRef.current.get(categoryID);
        if (!categoryProducts) {
            categoryProducts = products.items.filter((product) => product.CategoryID === categoryID);
            catToProductMapRef.current.set(categoryID, categoryProducts);
        }
        return categoryProducts;
    };
    return (<main className="container-fluid">
      <h3>HTML in Row Details</h3>
      <p>
        This grid shows product categories on each row. Expanding
        the rows shows an HTML element with information about
        the products in that category:
      </p>
      <FlexGrid itemsSource={categories} isReadOnly>
        <FlexGridColumn header="Category Name" binding="CategoryName" width="*"/>
        <FlexGridColumn header="Description" binding="Description" width="2*" allowSorting={false}/>
        <FlexGridDetail isAnimated template={(ctx) => <React.Fragment>
            ID: <b>{ctx.item.CategoryID}</b><br />
            Name: <b>{ctx.item.CategoryName}</b><br />
            Description: <b>{ctx.item.Description}</b><br />
            <ol>
              {getProducts(ctx.item.CategoryID).map(p => <li key={p.ProductID}>{p.ProductName}</li>)}
            </ol>
          </React.Fragment>}/>
      </FlexGrid>
      <h3>Grids in Row Details</h3>
      <p>
        You can add anything you want to the detail rows,
        including other grids. This example shows the same
        categories, but the detail row uses another grid
        to show the products:
      </p>
      <FlexGrid itemsSource={categories} isReadOnly>
        <FlexGridColumn header="Category Name" binding="CategoryName" width="*"/>
        <FlexGridColumn header="Description" binding="Description" width="2*" allowSorting={false}/>
        <FlexGridDetail maxHeight={250} template={(ctx) => <FlexGrid autoGenerateColumns={false} isReadOnly itemsSource={getProducts(ctx.item.CategoryID)}>
            <FlexGridColumn header="ID" binding="ProductID"/>
            <FlexGridColumn header="Name" binding="ProductName"/>
            <FlexGridColumn header="Qty/Unit" binding="QuantityPerUnit"/>
            <FlexGridColumn header="Unit Price" binding="UnitPrice"/>
            <FlexGridColumn header="Discontinued" binding="Discontinued"/>
          </FlexGrid>}/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
