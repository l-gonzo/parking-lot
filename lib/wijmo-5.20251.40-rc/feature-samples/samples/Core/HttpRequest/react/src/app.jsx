import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
function App() {
    const [data, setData] = useState([]);
    useEffect(() => {
        wijmo.httpRequest("https://services.odata.org/Northwind/Northwind.svc/Categories", {
            data: {
                $format: "json",
                $select: "CategoryID,CategoryName,Description"
            },
            success: (xhr) => {
                setData(JSON.parse(xhr.responseText).value);
            }
        });
    }, []);
    return (<div className="container-fluid">
      {data
            ? (<wjGrid.FlexGrid isReadOnly={true} itemsSource={data}>
            <wjGrid.FlexGridColumn binding="CategoryID"/>
            <wjGrid.FlexGridColumn binding="CategoryName"/>
            <wjGrid.FlexGridColumn binding="Description" width="*"/>
          </wjGrid.FlexGrid>)
            : null}
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
