import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import { TabPanel, Tab } from '@mescius/wijmo.react.nav';
import * as wjOdata from '@mescius/wijmo.odata';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
function App() {
    const [tabsInfo, setTabsInfo] = useState([]);
    useEffect(() => {
        const headers = 'Employees,Categories,Products,Customers'.split(',');
        const url = 'https://services.odata.org/Northwind/Northwind.svc/';
        headers.forEach((header) => {
            tabsInfo.push({
                header: header,
                data: new wjOdata.ODataCollectionView(url, header, { sortOnServer: false }),
            });
        });
        setTabsInfo([...tabsInfo]);
    }, []);
    return (<TabPanel>
      {tabsInfo.map((tab, idx) => (<Tab key={idx}>
          <a>{tab.header}</a>
          <div>
            <FlexGrid isReadOnly={true} itemsSource={tab.data}/>
          </div>
        </Tab>))}
    </TabPanel>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
