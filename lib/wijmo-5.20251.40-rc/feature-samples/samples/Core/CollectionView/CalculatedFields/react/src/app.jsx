import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { view } from './data';
function App() {
    return (<div className="container-fluid">
      <FlexGrid alternatingRowStep={0} showMarquee={true} selectionMode="MultiRange" autoGenerateColumns={false} itemsSource={view}>
        {/* regular fields */}
        <FlexGridColumn binding="product" header="Product"/>
        <FlexGridColumn binding="brand" header="Brand"/>
        <FlexGridColumn binding="unitPrice" header="Unit Price" format="c"/>
        <FlexGridColumn binding="qty" header="Quantity" format="n0"/>
        <FlexGridColumn binding="discount" header="Discount" format="p0"/>
        {/* calculated fields */}
        <FlexGridColumn binding="fullName" header="Full Name" cssClass="calculated"/>
        <FlexGridColumn binding="allCaps" header="Uppercase" cssClass="calculated"/>
        <FlexGridColumn binding="totalPrice" header="Total Price" format="c" cssClass="calculated"/>
        <FlexGridColumn binding="tax" header="Tax Amount" format="c" cssClass="calculated"/>
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
