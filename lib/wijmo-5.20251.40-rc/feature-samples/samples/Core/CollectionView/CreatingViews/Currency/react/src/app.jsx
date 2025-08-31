import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
const view = new wjCore.CollectionView(data, { sortDescriptions: ['country'] });
function App() {
    const [currentItem, setCurrentItem] = useState(view.currentItem);
    const formatData = (value, fmt) => {
        return wjCore.Globalize.format(value, fmt);
    };
    const onSelectedIndexChanged = useEvent((sender) => {
        setCurrentItem(sender.selectedItem);
    });
    return (<div className="container-fluid">
      <table className="table table-condensed">
        <tbody>
          <tr>
            <td>Country</td>
            <td>
              <wjInput.ComboBox itemsSource={view} selectedIndexChanged={onSelectedIndexChanged} displayMemberPath="country">
              </wjInput.ComboBox>
            </td>
          </tr>
          <tr>
            <td>Downloads</td>
            <td>{formatData(currentItem.downloads, 'n0')}</td>
          </tr>
          <tr>
            <td>Sales</td>
            <td>{formatData(currentItem.sales, 'c')}</td>
          </tr>
          <tr>
            <td>Expenses</td>
            <td>{formatData(currentItem.expenses, 'c')}</td>
          </tr>
        </tbody>
      </table>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
