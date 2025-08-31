import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { CellMaker } from '@mescius/wijmo.grid.cellmaker';
import './app.css';
import { getData, getCountries } from './data';
const data = getData(1000);
const countries = getCountries();
function App() {
    return (<div className="container-fluid">
      <FlexGrid showMarquee={true} selectionMode="MultiRange" autoGenerateColumns={false} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width={80}/>
        <FlexGridColumn binding="country" header="Country" dataMap={countries}/>
        <FlexGridColumn binding="img" header="Images" cssClass="cell-img" cellTemplate={CellMaker.makeImage({
            label: 'image for ${item.country}',
            click: (e, ctx) => alert('Clicked image for ' + ctx.item.country)
        })}/>
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
