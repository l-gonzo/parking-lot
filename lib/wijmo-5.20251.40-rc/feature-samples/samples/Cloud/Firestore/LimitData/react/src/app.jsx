import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { Firestore, Collection } from '@mescius/wijmo.cloud';
import { ComboBox, CollectionViewNavigator } from '@mescius/wijmo.react.input';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
const PROJECT_ID = 'test-9c0be';
const countries = ['Brazil', 'France', 'Germany', 'UK', 'USA'];
const fireStore = new Firestore(PROJECT_ID, API_KEY);
const customers = new Collection(fireStore, 'Customers', {
    sortDescriptions: ['CustomerID'],
    fields: [
        'CustomerID',
        'CompanyName',
        'ContactName',
        'City',
        'Country'
    ],
    pageSize: 6,
    pageOnServer: true
}).where('Country', '==', countries[0]);
function App() {
    // update filter when selected country changes
    const countryChanged = useEvent((countryCombo) => {
        customers.where('Country', '==', countryCombo.text);
        customers.moveToFirstPage();
    });
    return (<div className="container-fluid">
      <ComboBox itemsSource={countries} textChanged={countryChanged}/>
      <CollectionViewNavigator cv={customers} byPage={true} headerFormat="Page {current:n0}"/>
      <FlexGrid selectionMode="MultiRange" showMarquee={true} isReadOnly={true} itemsSource={customers}>
        <FlexGridColumn binding="CustomerID" header="Customer ID"/>
        <FlexGridColumn binding="CompanyName" header="Company Name" width={200}/>
        <FlexGridColumn binding="ContactName" header="Contact Name" width={150}/>
        <FlexGridColumn binding="City"/>
        <FlexGridColumn binding="Country"/>
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
