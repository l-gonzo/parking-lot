import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { MultiRow } from '@mescius/wijmo.react.grid.multirow';
import './app.css';
import { data, layout, getHeaderLayoutDefinition } from './data';
function App() {
    const [headerLayout, setHeaderLayout] = useState(getHeaderLayoutDefinition());
    return (<div className="container-fluid">
      <label>
        Custom Headers:
        <input type="checkbox" defaultChecked={headerLayout != null} onChange={e => {
            setHeaderLayout(e.target.checked ? getHeaderLayoutDefinition() : null);
        }}/>
      </label>
      <MultiRow itemsSource={data} layoutDefinition={layout} headerLayoutDefinition={headerLayout}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
