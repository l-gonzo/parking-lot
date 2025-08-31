import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { Firestore } from '@mescius/wijmo.cloud';
import { SortDescription } from '@mescius/wijmo';
import { FlexGrid, DataMap } from '@mescius/wijmo.grid';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create the Firestore data source
    const PROJECT_ID = 'test-9c0be';
    const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
    let fireStore = new Firestore(PROJECT_ID, API_KEY, {
        collections: ['Products', 'Categories', 'Suppliers']
    });
    // get products and data maps
    let products = fireStore.getCollection('Products');
    products.sortDescriptions.push(new SortDescription('ProductID', true));
    let mapCat = new DataMap(fireStore.getCollection('Categories'), 'CategoryID', 'CategoryName');
    let mapSup = new DataMap(fireStore.getCollection('Suppliers'), 'SupplierID', 'CompanyName');
    // show products as a grid
    let theGrid = new FlexGrid('#productGrid', {
        selectionMode: 'MultiRange',
        showMarquee: true,
        isReadOnly: true,
        allowAddNew: true,
        allowDelete: true,
        autoGenerateColumns: false,
        columns: [
            { binding: 'ProductID', header: 'ID' },
            { binding: 'ProductName', header: 'Product Name', width: 200, },
            { binding: 'CategoryID', header: 'Category', width: 150, dataMap: mapCat },
            { binding: 'SupplierID', header: 'Supplier', width: 150, dataMap: mapSup },
            { binding: 'UnitPrice', header: 'Unit Price', format: 'n2' },
            { binding: 'QuantityPerUnit', header: 'Qty per Unit', width: 150 },
            { binding: 'UnitsInStock', header: 'Units in Stock' },
            { binding: 'Discontinued' }
        ],
        itemsSource: products
    });
    const CLIENT_ID = '4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com';
    window.google.accounts.id.initialize({
        client_id: CLIENT_ID,
        callback: (credentialResponse) => {
            if (!credentialResponse || !credentialResponse.credential) {
                return console.log('You are not logged in!');
            }
            theGrid.isReadOnly = false;
        },
    });
    window.google.accounts.id.renderButton(document.getElementById("signIn"), { theme: "outline", size: "large" });
    window.google.accounts.id.prompt();
}
