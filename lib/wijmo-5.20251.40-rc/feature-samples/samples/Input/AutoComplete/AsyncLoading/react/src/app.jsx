import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [selectedItem, setSelectedItem] = useState({});
    const [selectedItemIsNull, setSelectedItemIsNull] = useState(true);
    const getItemBySearch = useEvent((query, max, callback) => {
        if (!query) {
            callback(null);
            return;
        }
        wijmo.httpRequest('https://services.odata.org/Northwind/Northwind.svc/Products', {
            data: {
                $format: 'json',
                $select: 'ProductID,ProductName',
                $filter: 'indexof(ProductName, \'' + query + '\') gt -1'
            },
            success: (xhr) => {
                let response = JSON.parse(xhr.response);
                callback(response.d ? response.d.results : response.value);
            }
        });
    });
    const onSelectedIndexChanged = useEvent((sender) => {
        setSelectedItem(sender.selectedItem || {});
        setSelectedItemIsNull(!(!!sender.selectedItem));
    });
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theAutoComplete">AutoComplete:</label>
        <wjInput.AutoComplete id="theAutoComplete" placeholder="Product Name" displayMemberPath="ProductName" itemsSourceFunction={getItemBySearch} selectedIndexChanged={onSelectedIndexChanged}/>
      </div>
      <p>Selected product:
        <b>
          {selectedItemIsNull ? 'None' : selectedItem.ProductName + '(ID:' + selectedItem.ProductID + ')'}
        </b>
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
