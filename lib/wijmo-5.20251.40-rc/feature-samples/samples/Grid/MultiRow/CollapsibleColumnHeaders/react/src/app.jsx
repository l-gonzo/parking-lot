import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { MultiRow } from '@mescius/wijmo.react.grid.multirow';
import { ComboBox } from '@mescius/wijmo.react.input';
import './app.css';
import { cbCollapsedHeadersSource, data } from './data';
function App() {
    const [showHeaderCollapseButton, setShowHeaderCollapseButton] = useState(true);
    const [collapsedHeaders, setCollapsedHeaders] = useState(true);
    return (<div className="container-fluid">
      <MultiRow itemsSource={data.orders} layoutDefinition={data.ldThreeLines} showHeaderCollapseButton={showHeaderCollapseButton} collapsedHeaders={collapsedHeaders} collapsedHeadersChanged={(s) => setCollapsedHeaders(s.collapsedHeaders)}/>
      <div>
        <label>
          Collapsed Headers{' '}
          <ComboBox itemsSource={cbCollapsedHeadersSource} displayMemberPath="name" selectedValuePath="value" selectedValue={collapsedHeaders} selectedIndexChanged={(s) => setCollapsedHeaders(s.selectedValue)}/>
        </label>
        <label>
          Show Header Collapse Button{' '}
          <input type="checkbox" defaultChecked={true} onChange={(e) => setShowHeaderCollapseButton(e.target.checked)}/>
        </label>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
