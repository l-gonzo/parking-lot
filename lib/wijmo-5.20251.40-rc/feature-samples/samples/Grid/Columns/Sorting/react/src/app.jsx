import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { CollectionView } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { AllowSorting } from '@mescius/wijmo.grid';
import { ComboBox } from '@mescius/wijmo.react.input';
import './app.css';
import { allowSortingOptions, data } from './data';
const view = new CollectionView(data);
function App() {
    const [allowSorting, setAllowSorting] = useState(AllowSorting.MultiColumn);
    return (<main className="container-fluid">
      <label>
        allowSorting:{' '}
        <ComboBox itemsSource={allowSortingOptions} selectedIndex={allowSorting} selectedIndexChanged={(sender) => {
            view.sortDescriptions.clear();
            setAllowSorting(sender.selectedIndex);
        }}/>
      </label>
      <FlexGrid itemsSource={view} allowSorting={allowSorting}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
