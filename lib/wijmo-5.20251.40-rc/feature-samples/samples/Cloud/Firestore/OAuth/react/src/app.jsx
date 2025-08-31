import React, { useEffect, useState } from 'react';
import { Firestore } from '@mescius/wijmo.cloud';
import { SortDescription } from '@mescius/wijmo';
import { DataMap } from '@mescius/wijmo.grid';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
// create the Firestore data source
const PROJECT_ID = 'test-9c0be';
const API_KEY = 'AIzaSyCvuXEzP57I5CQ9ifZDG2K8M3nDa1LOPE';
let fireStore = new Firestore(PROJECT_ID, API_KEY, {
    collections: ['Products', 'Categories', 'Suppliers']
});
// get products and data maps
let products = fireStore.getCollection('Products');
products.sortDescriptions.push(new SortDescription('ProductID', true));
let mapCat = new DataMap(fireStore.getCollection('Categories'), 'CategoryID', 'CategoryName');
let mapSup = new DataMap(fireStore.getCollection('Suppliers'), 'SupplierID', 'CompanyName');
function App() {
    const [isLogin, setIsLogin] = useState(false);
    useEffect(() => {
        // create the OAuth2 component
        const CLIENT_ID = '60621001861-h0u4ek4kmd3va9o2bubhq9ean0bgrhu2.apps.googleusercontent.com';
        const google = window.google;
        google.accounts.id.initialize({
            client_id: CLIENT_ID,
            callback: (credentialResponse) => {
                if (!credentialResponse || !credentialResponse.credential) {
                    return console.log('You are not logged in!');
                }
                setIsLogin(true);
            },
        });
        google.accounts.id.renderButton(document.getElementById("signIn"), { theme: "outline", size: "large" });
        google.accounts.id.prompt();
    }, []);
    return (<div className="container-fluid">
      <div className="auth">
        <div id="signIn"/>
      </div>
      <FlexGrid selectionMode="MultiRange" showMarquee={true} allowAddNew={true} allowDelete={true} isReadOnly={!isLogin} itemsSource={products} autoGenerateColumns={false}>
        <FlexGridColumn binding="ProductID" header="ID"/>
        <FlexGridColumn binding="ProductName" header="Product Name" width={200}/>
        <FlexGridColumn binding="CategoryID" header="Category" width={150} dataMap={mapCat}/>
        <FlexGridColumn binding="SupplierID" header="Supplier" width={150} dataMap={mapSup}/>
        <FlexGridColumn binding="UnitPrice" header="Unit Price" format="n2"/>
        <FlexGridColumn binding="QuantityPerUnit" header="Qty per Unit" width={150}/>
        <FlexGridColumn binding="UnitsInStock" header="Units in Stock"/>
        <FlexGridColumn binding="Discontinued"/>
      </FlexGrid>
    </div>);
}
