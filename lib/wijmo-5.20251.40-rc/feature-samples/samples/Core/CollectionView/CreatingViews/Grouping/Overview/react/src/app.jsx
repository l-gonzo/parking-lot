import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect } from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const view = new wijmo.CollectionView(data, {
    currentItem: null,
    sortDescriptions: [new wijmo.SortDescription('sales', false)]
});
function App() {
    const dumpData = () => {
        if (!view.groups) {
            console.log('*** no groups');
        }
        else {
            console.log('*** ' + view.groups.length + ' groups:');
            view.groups.forEach((group) => dumpGroup(group, ''));
        }
    };
    const dumpGroup = (group, level) => {
        // show information for this group
        let propName = group.groupDescription['propertyName'], groupName = group.name, groupInfo = propName + ' > ' + groupName; // group summary
        //
        groupInfo += ' (' + group.items.length + ' items)'; // item count
        groupInfo += ' total sales: ' + wijmo.Globalize.format(group.getAggregate(wijmo.Aggregate.Sum, 'sales'), 'c2');
        console.log(level + groupInfo);
        //
        // show subgroups
        if (group.groups) {
            group.groups.forEach((child) => dumpGroup(child, level + '  '));
        }
    };
    useEffect(() => {
        // change the grouping
        document.addEventListener('change', (e) => {
            // remove the old groups
            view.groupDescriptions.clear();
            //
            // add the new groups
            let filter = e.target;
            if (filter.value) {
                filter.value.split(',').forEach((prop) => {
                    // group sales by value ranges
                    let pgd;
                    if (prop == 'sales') {
                        pgd = new wijmo.PropertyGroupDescription(prop, (item) => {
                            if (item.sales > 8000)
                                return 'High';
                            if (item.sales > 4000)
                                return 'Medium';
                            return 'Low';
                        });
                    }
                    else { // group others by value
                        pgd = new wijmo.PropertyGroupDescription(prop);
                    }
                    view.groupDescriptions.push(pgd);
                });
            }
        });
    }, []);
    return (<div className="container-fluid">
      <label>
        <input type="radio" name="filter" value="" defaultChecked={true}/>
        No Grouping
      </label>
      <label>
        <input type="radio" name="filter" value="country"/>
        By Country
      </label>
      <label>
        <input type="radio" name="filter" value="country,product"/>
        By Country and by Product
      </label>
      <label>
        <input type="radio" name="filter" value="country,product,sales"/>
        By Country, Product, and Sales
      </label>
      <p>
        <button className="btn btn-default" onClick={dumpData}>
          Show Result on Console
        </button>
      </p>
      <wjGrid.FlexGrid itemsSource={view} alternatingRowStep={0} headersVisibility="Column"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
