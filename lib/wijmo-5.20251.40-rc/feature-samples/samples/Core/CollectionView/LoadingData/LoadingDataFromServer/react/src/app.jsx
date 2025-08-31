import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import * as wijmo from '@mescius/wijmo';
function App() {
    const viewRef = useRef(new wijmo.CollectionView());
    const [data, setData] = useState([]);
    useEffect(() => {
        wijmo.httpRequest('https://services.odata.org/Northwind/Northwind.svc/Categories', {
            data: {
                $format: 'json',
                $select: 'CategoryID,CategoryName,Description'
            },
            success: (xhr) => {
                // got the data, assign it to the CollectionView
                let response = JSON.parse(xhr.response);
                let data = response.d ? response.d.results : response.value;
                //
                // use the result as the sourceCollection
                viewRef.current.sourceCollection = data;
                setData(data);
            }
        });
    }, []);
    return (<div className="container-fluid">
      {viewRef.current.items.map((item) => <li key={item.CategoryID}>
          {item.CategoryID} <b>{item.CategoryName}</b> {item.Description}
        </li>)}
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
