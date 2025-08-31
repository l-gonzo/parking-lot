import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { CollectionView } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const view = new CollectionView(data, {
    sortDescriptions: ["country"],
    trackChanges: true
});
function App() {
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <FlexGrid itemsSource={view} allowAddNew={true} allowDelete={true}/>
        </div>
        <div className="col-xs-6">
          <h4>Edited Items:</h4>
          <FlexGrid className="changed edited" itemsSource={view.itemsEdited} isReadOnly={true}/>
          <h4>Added Items:</h4>
          <FlexGrid className="changed added" itemsSource={view.itemsAdded} isReadOnly={true}/>
          <h4>Removed Items:</h4>
          <FlexGrid className="changed removed" itemsSource={view.itemsRemoved} isReadOnly={true}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
