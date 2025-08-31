import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { Firestore } from '@mescius/wijmo.cloud';
import { DataMap } from '@mescius/wijmo.grid';
import { ComboBox } from '@mescius/wijmo.react.input';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { FlexChart, FlexChartLegend, FlexChartAxis, FlexChartSeries } from '@mescius/wijmo.react.chart';
import './app.css';
const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
const PROJECT_ID = 'test-9c0be';
let fireStore = new Firestore(PROJECT_ID, API_KEY, {
    collections: ['Products', 'Categories', 'Suppliers']
});
const categories = fireStore.getCollection('Categories');
const products = fireStore.getCollection('Products');
const supplierMap = new DataMap(fireStore.getCollection('Suppliers'), 'SupplierID', 'CompanyName');
function App() {
    // update product filter when selected category changes
    const categoryChanged = useEvent((categoryCombo) => {
        let cat = categoryCombo.selectedItem;
        products.filter = item => {
            return cat == null || cat.CategoryID == item.CategoryID;
        };
    });
    return (<div className="container-fluid">
      <label>
        Category{' '}
        <ComboBox placeholder="(All Categories)" displayMemberPath="CategoryName" isRequired={false} selectedIndexChanged={categoryChanged} itemsSource={categories}/>
      </label>
      <div className="row">
        <div className="col-sm-6">
          <FlexGrid selectionMode="MultiRange" showMarquee={true} isReadOnly={true} itemsSource={products}>
            <FlexGridColumn binding="ProductName" header="Product Name" width={200}/>
            <FlexGridColumn binding="UnitPrice" header="Unit Price" format="n2"/>
            <FlexGridColumn binding="QuantityPerUnit" header="Quantity Per Unit" width={150}/>
            <FlexGridColumn binding="SupplierID" header="Supplier" dataMap={supplierMap} width={200}/>
            <FlexGridColumn binding="UnitsInStock" header="In Stock" format="n0"/>
            <FlexGridColumn binding="UnitsOnOrder" header="On Order" format="n0"/>
          </FlexGrid>
        </div>
        <div className="col-sm-6">
          <FlexChart chartType="Bar" bindingX="ProductName" itemsSource={products}>
            <FlexChartLegend position="Bottom"/>
            <FlexChartAxis wjProperty="axisX" majorGrid={true} axisLine={false}/>
            <FlexChartAxis wjProperty="axisY" majorGrid={false} axisLine={false} reversed={true}/>
            <FlexChartSeries binding="UnitPrice" name="Product Unit Prices (US$)"/>
          </FlexChart>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
