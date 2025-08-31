import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { GoogleSheet } from '@mescius/wijmo.cloud';
import { DataMap } from '@mescius/wijmo.grid';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
const SHEETIDNW = '1qnf-FCONZj_AmOlyNkpIA3mKvP8FQtVOr7K8Awpo360';
const APIKEY = 'AIzaSyCvuXEzP57I5CQ9ifZDG2_K8M3nDa1LOPE';
const gs = new GoogleSheet(SHEETIDNW, APIKEY, {
    sheets: ['Products', 'Categories', 'Suppliers']
});
const products = gs.getSheet('Products');
function App() {
    const [user, setUser] = useState(null);
    useEffect(() => {
        window.google.accounts.id.initialize({
            client_id: "4727401369-ia1ur90eb7et0udmkvugc8i7c3v7u4t4.apps.googleusercontent.com",
            callback: (credentialResponse) => {
                if (!credentialResponse || !credentialResponse.credential) {
                    return console.log('not logged in');
                }
                setUser(credentialResponse);
            },
        });
        window.google.accounts.id.renderButton(document.getElementById("signIn"), {
            theme: "outline",
            size: "large",
        });
        if (!user) {
            window.google.accounts.id.prompt();
        }
    }, []);
    // assign data maps to grid columns
    const loadedRows = useEvent((s) => {
        let categoryCol = s.getColumn('CategoryID');
        if (categoryCol && !categoryCol.dataMap) {
            categoryCol.header = 'Category';
            categoryCol.width = 200;
            categoryCol.dataMap = new DataMap(gs.getSheet('Categories'), 'CategoryID', 'CategoryName');
        }
        let supplierCol = s.getColumn('SupplierID');
        if (supplierCol && !supplierCol.dataMap) {
            supplierCol.header = 'Supplier';
            supplierCol.width = 200;
            supplierCol.dataMap = new DataMap(gs.getSheet('Suppliers'), 'SupplierID', 'CompanyName');
        }
    });
    return (<div className="container-fluid">
      <div className="auth">
        <div id="signIn"></div>
      </div>
      <FlexGrid selectionMode="MultiRange" showMarquee={true} allowAddNew={true} allowDelete={true} isReadOnly={!user} itemsSource={products} loadedRows={loadedRows}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
