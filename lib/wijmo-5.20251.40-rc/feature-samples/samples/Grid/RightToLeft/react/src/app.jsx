import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { CollectionView } from '@mescius/wijmo';
import { data } from './data';
const view = new CollectionView(data);
function App() {
    return (<main className="container-fluid">
      <div className="col-md-6">
        <h2>
          Left to Right
        </h2>
        <FlexGrid itemsSource={view}/>
      </div>
      <div className="col-md-6" dir="rtl">
        <h2>
          Right to Left
        </h2>
        <FlexGrid itemsSource={view}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
