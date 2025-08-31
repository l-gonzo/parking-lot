import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { family, workers } from './data';
function App() {
    const [showAsTree, setShowAsTree] = useState(true);
    return (<main className="container-fluid">
      <label>
        Show as Tree:{' '}
        <input type="checkbox" checked={showAsTree} onChange={e => {
            setShowAsTree(!showAsTree);
        }}/>
      </label>
      <FlexGrid itemsSource={family} headersVisibility="None" childItemsPath={showAsTree ? 'children' : ''}>
        <FlexGridColumn binding="name" header="Name" width="*"/>
      </FlexGrid>
      <p>
        There are also 'heterogeneous' hierarchies, where items at different levels
        have different types and different child item properties.</p>
      <p>
        For example, the grid below is bound to a collection of 'worker' objects
        which receive 'checks' which list 'earnings':</p>
      <FlexGrid headersVisibility="Column" childItemsPath={['checks', 'earnings']} itemsSource={workers}>
        <FlexGridColumn binding="name" header="Name"/>
        <FlexGridColumn binding="hours" dataType="Number" allowSorting={false}/>
        <FlexGridColumn binding="rate" dataType="Number" allowSorting={false}/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
