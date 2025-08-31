import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { Globalize } from '@mescius/wijmo';
import { FlexGrid, FlexGridColumn, FlexGridCellTemplate } from '@mescius/wijmo.react.grid';
import './app.css';
import { data, products, colors, countryMap } from './data';
function App() {
    // get a country object from a data item
    // (this makes our template expressions simpler)
    const getCountry = (item) => {
        return countryMap.getDataItem(item.country);
    };
    // format numbers and dates
    const format = (val, fmt) => {
        return Globalize.format(val, fmt);
    };
    return (<main className="container-fluid">
      <p>
        This sample shows how to use the <b>FlexGridCellTemplate</b> child component
        (part of our React interop) as well as the <b>cellTemplate</b> property.
      </p>
      <FlexGrid showSelectedHeaders="All" selectionMode="MultiRange" headersVisibility="Column" showMarquee={true} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true} width=".5*"/>
        <FlexGridColumn binding="date" header="Date" width="*"/>
        <FlexGridColumn binding="product" header="Product" dataMap={products} width="*"/>
        <FlexGridColumn header="Country" binding="country" dataMap={countryMap} width="*">
          <FlexGridCellTemplate cellType="Cell" template={(cell) => <React.Fragment>
            <span className={'flag-icon flag-icon-' + getCountry(cell.item).flag}></span>
            {' '}
            {cell.col.dataMap.getDisplayValue(cell.item.country)}
          </React.Fragment>}/>
        </FlexGridColumn>
        <FlexGridColumn binding="color" header="Color" dataMap={colors} width="*">
          <FlexGridCellTemplate cellType="Cell" template={(cell) => <React.Fragment>
            <span className="color-tile" style={{ 'background': cell.item.color }}></span>
            &nbsp;
            {cell.item.color}
          </React.Fragment>}/>
        </FlexGridColumn>
        <FlexGridColumn binding="color" header="Color *" dataMap={colors} width="*" cellTemplate="<span class='color-tile' style='background:${value}'></span> ${text}"/>
        <FlexGridColumn binding="value" header="Value" format="c0" width="*"/>
        <FlexGridColumn binding="change" header="Change" align="center" format="p0" width="*">
          <FlexGridCellTemplate cellType="Cell" template={(cell) => <React.Fragment>
            <span className={cell.item.change > 0 ? 'change-up' : 'change-down'}>
              {format(cell.item.change, cell.col.format)}
            </span>
          </React.Fragment>}/>
        </FlexGridColumn>
      </FlexGrid>
      <p>
        <b>*</b>: Columns created with the <b>cellTemplate</b> property.
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
