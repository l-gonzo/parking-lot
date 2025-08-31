import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjCore from '@mescius/wijmo';
import * as wjData from '@mescius/wijmo.odata';
import './app.css';
const nwindService = 'https://services.odata.org/Northwind/Northwind.svc';
function App() {
    const [lazyLoadODataItems, setLazyLoadODataItems] = useState([]);
    useEffect(() => {
        created();
    }, []);
    const created = () => {
        var employees = new wjData.ODataCollectionView(nwindService, "Employees", {
            fields: "EmployeeID,FirstName,LastName".split(","),
            loaded: () => {
                var items = employees.items.map(e => {
                    e.FullName = e.FirstName + " " + e.LastName;
                    e.Orders = []; // lazy-load orders
                    return e;
                });
                setLazyLoadODataItems(items);
            }
        });
    };
    const lazyLoadODataFunction = useEvent((node, callback) => {
        switch (node.level) {
            // load orders for an employee
            case 0:
                var url = "Employees(" + node.dataItem.EmployeeID + ")/Orders";
                var orders = new wjData.ODataCollectionView(nwindService, url, {
                    fields: "OrderID,ShipName,ShipCountry".split(","),
                    loaded: () => {
                        var items = orders.items.map(function (e) {
                            e.Order_Details = []; // lazy-order details
                            return e;
                        });
                        callback(items);
                    }
                });
                break;
            // load extended details for an order
            case 1:
                var url = "Order_Details_Extendeds/?$filter=OrderID eq " +
                    node.dataItem.OrderID;
                var details = new wjData.ODataCollectionView(nwindService, url, {
                    fields: "ProductName,ExtendedPrice".split(","),
                    loaded: () => {
                        var items = details.items.map(e => {
                            e.Summary = wjCore.format("{ProductName}: {ExtendedPrice:c}", e);
                            return e;
                        });
                        callback(items);
                    }
                });
                break;
            // default
            default:
                callback(null);
        }
    });
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={lazyLoadODataItems} displayMemberPath={['FullName', 'ShipName', 'Summary']} childItemsPath={['Orders', 'Order_Details']} lazyLoadFunction={lazyLoadODataFunction}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
