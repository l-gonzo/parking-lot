import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { CellMaker } from '@mescius/wijmo.grid.cellmaker';
import './app.css';
import { countries, data } from './data';
function App() {
    return (<div className="container-fluid">
      <FlexGrid showMarquee={true} selectionMode="MultiRange" autoGenerateColumns={false} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width={80}/>
        <FlexGridColumn binding="country" header="Country" dataMap={countries}/>
        <FlexGridColumn binding="country" header="Simple Button" width={150} cellTemplate={CellMaker.makeButton({
            click: (e, ctx) => alert('Clicked Button ** ' + ctx.item.country + ' **')
        })}/>
        <FlexGridColumn binding="country" header="Custom Button" width={150} cellTemplate={CellMaker.makeButton({
            text: '<b>${item.country}</b> Button',
            click: (e, ctx) => alert('Clicked Button ** ' + ctx.item.country + ' **')
        })}/>
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
