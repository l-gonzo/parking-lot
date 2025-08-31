import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { GoogleSheet } from '@mescius/wijmo.cloud';
import { FlexGrid, DataMap } from '@mescius/wijmo.grid';
document.readyState === 'complete' ? init() : window.onload = init;
function init() {
    // create the GoogleSheet data source
    const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
    const SHEET_ID_NW = '1qnf-FCONZj_AmOlyNkpIA3mKvP8FQtVOr7K8Awpo360';
    let gsNWind = new GoogleSheet(SHEET_ID_NW, API_KEY, {
        sheets: ['Products', 'Categories', 'Suppliers']
    });
    // show products as a grid
    let theGrid = new FlexGrid('#productGrid', {
        selectionMode: 'MultiRange',
        showMarquee: true,
        isReadOnly: true,
        allowAddNew: true,
        allowDelete: true,
        itemsSource: gsNWind.getSheet('Products'),
        loadedRows: s => {
            // assign data maps to columns
            let categoryColumn = s.getColumn('CategoryID');
            if (categoryColumn && !categoryColumn.dataMap) {
                categoryColumn.header = 'Category';
                categoryColumn.width = 200;
                categoryColumn.dataMap = new DataMap(gsNWind.getSheet('Categories'), 'CategoryID', 'CategoryName');
            }
            let supplierColumn = s.getColumn('SupplierID');
            if (supplierColumn && !supplierColumn.dataMap) {
                supplierColumn.header = 'Supplier';
                supplierColumn.width = 200;
                supplierColumn.dataMap = new DataMap(gsNWind.getSheet('Suppliers'), 'SupplierID', 'CompanyName');
            }
        }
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
