import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { CollectionView } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import { data } from './data';
const view = new CollectionView(data, {
    refreshOnEdit: false // on-demand sorting and filtering
});
function App() {
    return (<main className="container-fluid">
      <FlexGrid alternatingRowStep={0} itemsSource={view}>
        <FlexGridFilter />
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
