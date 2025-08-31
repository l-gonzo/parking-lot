import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { CollectionView } from '@mescius/wijmo';
import { ComboBox, CollectionViewNavigator } from '@mescius/wijmo.react.input';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const view = new CollectionView(data, {
    pageSize: 5
});
function App() {
    return (<div className="container-fluid">
      <label htmlFor="cmb-pg-size">Page Size</label>
      <ComboBox id="cmb-pg-size" itemsSource={[0, 5, 10]} selectedValue={view.pageSize} textChanged={(s) => view.pageSize = s.selectedValue}/>
      <br />

      <label htmlFor="cv-nav">Navigate By Item</label>
      <CollectionViewNavigator cv={view} headerFormat={'Item {currentItem:n0} of {itemCount:n0} (on page {currentPage:n0})'}/>
      <br />

      <label htmlFor="cv-pg">Navigate By Page</label>
      <CollectionViewNavigator cv={view} byPage={true} headerFormat={'Page {current:n0} of {count:n0}'}/>
      <br />

      <FlexGrid itemsSource={view} selectionMode={'RowRange'} showMarquee={true}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
