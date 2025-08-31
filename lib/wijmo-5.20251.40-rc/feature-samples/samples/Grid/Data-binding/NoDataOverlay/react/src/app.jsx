import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
function App() {
    return (<main className="container-fluid">
      <wjGrid.FlexGrid autoGenerateColumns={false} itemsSource={[]} noDataOverlayContent="No data available">
        <wjGrid.FlexGridColumn binding="country" header="Country" width="2*"/>
        <wjGrid.FlexGridColumn binding="sales" header="Sales" width="*" format="n2"/>
        <wjGrid.FlexGridColumn binding="expenses" header="Expenses" width="*" format="n2"/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
